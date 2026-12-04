import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Flex, Steps as AntSteps } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import InfoPage from '@kne/info-page';
import { useFormContext } from '@kne/react-form-antd';
import useControlValue from '@kne/use-control-value';
import classnames from 'classnames';
import omit from 'lodash/omit';
import { useIntl } from '@kne/react-intl';
import FormInfo from './FormInfo';
import withLocale from './withLocale';
import { markNestBlock } from './nestBlock';
import useStepsOrientation from './useStepsOrientation';
import style from './style.module.scss';

const collectFieldNames = (item = {}) => {
  if (Array.isArray(item.fieldNames) && item.fieldNames.length) {
    return item.fieldNames.filter(Boolean);
  }
  return (item.list || []).map(field => field?.props?.name).filter(Boolean);
};

/** 与提交失败 ScrollToError 一致：滚到字段 fieldRef */
const scrollToFieldByName = (openApi, name, scrollProps = {}) => {
  const el = openApi?.getField?.({ name })?.fieldRef?.current;
  if (el && typeof el.scrollIntoView === 'function') {
    requestAnimationFrame(() => {
      el.scrollIntoView(scrollProps);
    });
  }
};

/**
 * 校验指定字段，全部 PASS 才返回 true。
 * 失败时默认滚到首个未通过字段（与表单提交 ScrollToError 同类行为）。
 */
export const validateFieldsByName = (openApi, names = [], { scrollOnError = true, scrollProps = {} } = {}) => {
  if (!openApi?.validateField || !openApi?.emitter || !names.length) {
    return Promise.resolve(true);
  }

  return Promise.all(
    names.map(
      name =>
        new Promise(resolve => {
          const field = openApi.getField?.({ name });
          if (!field?.id) {
            resolve(true);
            return;
          }

          let settled = false;
          let subscription;
          const finish = pass => {
            if (settled) {
              return;
            }
            settled = true;
            subscription?.remove?.();
            clearTimeout(timer);
            resolve(!!pass);
          };

          subscription = openApi.emitter.addListener(`form-field:validate:complete:${field.id}`, ({ validate } = {}) => {
            finish(validate?.status === 'PASS');
          });

          openApi.validateField({ name });

          const timer = setTimeout(() => {
            const latest = openApi.getField?.({ name });
            finish(latest?.isPass === true || latest?.validate?.status === 'PASS');
          }, 2000);
        })
    )
  ).then(results => {
    const pass = results.every(Boolean);
    if (!pass && scrollOnError) {
      const failIndex = results.findIndex(item => !item);
      if (failIndex >= 0) {
        scrollToFieldByName(openApi, names[failIndex], scrollProps);
      }
    }
    return pass;
  });
};

/** name + groupName（List 子字段 error.name 是项内名，groupName 才是列表名） */
const findFirstErrorStepIndex = (items, errors) => {
  const tokens = new Set();
  (errors || []).forEach(item => {
    if (item?.name) {
      tokens.add(item.name);
    }
    if (item?.groupName) {
      tokens.add(item.groupName);
    }
  });
  if (!tokens.size) {
    return -1;
  }
  return items.findIndex(step => collectFieldNames(step).some(name => tokens.has(name)));
};

/** 用 fieldRef 落在哪一块 steps-embed-panel 上判定错步（比纯 name 归属更稳） */
const findErrorStepIndexByFieldRef = (panels, errors) => {
  if (!panels?.length) {
    return -1;
  }
  const list = Array.from(panels);
  return list.findIndex(panel =>
    (errors || []).some(item => {
      const el = item?.fieldRef?.current;
      return el && typeof panel.contains === 'function' && panel.contains(el);
    })
  );
};

const stepPanelHasError = (panel, errors) => {
  if (!panel) {
    return false;
  }
  return (errors || []).some(item => {
    const el = item?.fieldRef?.current;
    return el && typeof panel.contains === 'function' && panel.contains(el);
  });
};

/**
 * 嵌入父级 Form 的分步区域（不自建 Form）。
 * - 下一步：校验当前步字段
 * - 父表单提交失败：跳到首个出错步骤
 * - 父表单重置：回到第 0 步
 * 独立向导请继续用 FormSteps（自带 Form，行为不变）。
 */
const Steps = withLocale(p => {
  const { formatMessage } = useIntl();
  const {
    className,
    stepsClassName,
    title,
    subtitle,
    bordered,
    items = [],
    showActions = true,
    prevText,
    nextText,
    prevIcon,
    nextIcon,
    /** 最后一步右侧提交按钮（由外层表单传入，复用表单 SubmitButton 的 render 参数，Steps 不单独定义） */
    submitButton,
    ...stepProps
  } = Object.assign(
    {},
    {
      defaultCurrent: 0,
      prevText: formatMessage({ id: 'prev' }),
      nextText: formatMessage({ id: 'next' }),
      prevIcon: <LeftOutlined />,
      nextIcon: <RightOutlined />
    },
    p
  );

  const { openApi } = useFormContext() || {};
  const rootRef = useRef(null);
  const [nextLoading, setNextLoading] = useState(false);
  const [currentStep, onStepChange] = useControlValue(stepProps, {
    value: 'current',
    defaultValue: 'defaultCurrent'
  });

  const { stepsOrientation, isVerticalSteps, containerRef, stepsRef } = useStepsOrientation({
    orientation: stepProps.orientation,
    items
  });
  const isLastStep = currentStep >= items.length - 1;

  const jumpToErrorStep = useCallback(
    errors => {
      const panels = rootRef.current?.querySelectorAll?.(`.${style['steps-embed-panel']}`);
      // 当前步已有校验错误：留在本步（避免 FocusSteps 下 name 对不上时误跳到后面的错步）
      if (stepPanelHasError(panels?.[currentStep], errors)) {
        return;
      }
      let index = findErrorStepIndexByFieldRef(panels, errors);
      if (index < 0) {
        index = findFirstErrorStepIndex(items, errors);
      }
      if (index < 0 || index === currentStep) {
        return;
      }
      onStepChange(index);
      requestAnimationFrame(() => {
        rootRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
      });
    },
    [currentStep, items, onStepChange]
  );

  useEffect(() => {
    const emitter = openApi?.emitter;
    if (!emitter?.addListener) {
      return undefined;
    }

    const onSubmitError = errors => jumpToErrorStep(errors);
    const onSubmitComplete = ({ isPass, errors } = {}) => {
      if (!isPass) {
        jumpToErrorStep(errors);
      }
    };
    const onReset = () => onStepChange(0);

    const errorSub = emitter.addListener('form:submit:error', onSubmitError);
    const completeSub = emitter.addListener('form:submit:complete', onSubmitComplete);
    const resetSub = emitter.addListener('form:reset', onReset);
    return () => {
      errorSub?.remove?.();
      completeSub?.remove?.();
      resetSub?.remove?.();
    };
  }, [openApi, jumpToErrorStep, onStepChange]);

  const handleNext = useCallback(async () => {
    if (nextLoading || isLastStep) {
      return;
    }
    setNextLoading(true);
    try {
      const pass = await validateFieldsByName(openApi, collectFieldNames(items[currentStep]));
      if (pass) {
        onStepChange(Math.min(items.length - 1, currentStep + 1));
      }
    } finally {
      setNextLoading(false);
    }
  }, [currentStep, isLastStep, items, nextLoading, onStepChange, openApi]);

  const handlePrev = useCallback(() => {
    onStepChange(Math.max(0, currentStep - 1));
  }, [currentStep, onStepChange]);

  if (!items.length) {
    return null;
  }

  return (
    <div ref={rootRef} className={classnames(className, style['steps-embed'])}>
      <InfoPage.Part title={title} subtitle={subtitle} bordered={bordered}>
        <Flex vertical gap={24}>
          <div ref={containerRef} className={style['steps-nav']}>
            <div ref={stepsRef} className={style['steps-measure']}>
              <AntSteps
                {...omit(stepProps, ['current', 'defaultCurrent', 'onChange', 'orientation', 'items'])}
                current={currentStep}
                orientation={stepsOrientation}
                className={classnames('kne-form-steps', stepsClassName, style['steps'], {
                  [style['steps-vertical']]: isVerticalSteps
                })}
                items={items.map((item, index) => ({
                  title: item.title || formatMessage({ id: 'untitledStep' }, { index: index + 1 })
                }))}
              />
            </div>
          </div>

          {items.map((item, index) => (
            <div key={item.key || item.id || index} className={style['steps-embed-panel']} style={index === currentStep ? undefined : { display: 'none' }} aria-hidden={index !== currentStep}>
              {item.children != null ? item.children : <FormInfo column={item.column} gap={item.gap} list={item.list || []} />}
            </div>
          ))}

          {showActions ? (
            <Flex className={style['steps-actions']} justify="space-between" align="center" gap={8} wrap="wrap">
              <div className={style['steps-actions-side']}>
                {currentStep > 0 ? (
                  <Button type="link" size="small" icon={prevIcon} onClick={handlePrev}>
                    {prevText}
                  </Button>
                ) : null}
              </div>
              <div className={style['steps-actions-side']}>
                {!isLastStep ? (
                  <Button type="link" size="small" icon={nextIcon} iconPosition="end" loading={nextLoading} onClick={handleNext}>
                    {nextText}
                  </Button>
                ) : (
                  submitButton || null
                )}
              </div>
            </Flex>
          ) : null}
        </Flex>
      </InfoPage.Part>
    </div>
  );
});

export default markNestBlock(Steps);
