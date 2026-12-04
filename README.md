<!--START_SECTION:DOC_MD-->

# form-info

### 描述

构建一个更加美观的form表单组件

### 安装

```shell
npm i --save @kne/form-info
```

### 概述

这是一个基于 React 和 Ant Design 的高颜值表单组件库，专为现代化 Web 应用设计。该组件库通过优雅的视觉设计和丰富的交互功能，为开发者提供了一套完整的表单解决方案。

#### 核心特点

**美观优雅的界面设计** - 采用现代化的视觉风格，配合精心设计的间距、色彩和排版，让表单界面更加专业美观。

**多样化的表单组件** - 提供 FormInfo、FormModal、FormSteps、FormStepsModal、List、TableList、EditableList、MatrixScale、MultiField 等丰富的表单组件，满足各种复杂的业务场景需求。

**灵活的布局系统** - 支持响应式网格布局和 Flexbox 布局，可以轻松实现单列、多列以及自定义复杂布局。

**强大的列表功能** - 内置 List、TableList、EditableList 等列表组件，支持动态添加/删除、嵌套列表、行内编辑（大数据量不卡顿）等高级功能。

**多步骤表单支持** - 提供 FormSteps 和 FormStepsModal 组件，轻松实现向导式表单流程，提升用户体验。

**国际化支持** - 内置中英文语言包，支持自定义国际化文本，便于多语言应用开发。

**完整的事件系统** - 提供丰富的回调函数和事件钩子，支持表单验证、数据处理、状态管理等完整生命周期控制。

**高度可定制** - 组件设计充分考虑扩展性，支持自定义样式、图标、按钮文本等，满足个性化需求。

该组件库特别适合企业级应用、管理系统、数据录入平台等需要大量表单交互的场景，能够显著提升开发效率和用户体验。

### 示例(全屏)

#### 示例样式

```scss
@use '~@kne/responsive-utils/scss' as resp;

// 手机预览下给示例内容留白，便于观察层级与间距
@include resp.mobile-container {
  .example-driver-runner {
    padding: 12px 16px 24px;
    box-sizing: border-box;
  }
}

// TODO 临时验收：远程 components-core 内旧版 super-select 同名类会盖掉 --super-select-input-* 变量规则，清理 components-core 后删除
.kne-super-select_d8lGc.kne-super-select_d8lGc {
  background-color: var(--super-select-input-bg, #fff);
  color: var(--super-select-input-color, inherit);
  border: 1px solid var(--super-select-input-border-color, var(--font-color-grey-3));
  padding: 0 var(--super-select-input-padding-x, var(--padding-x));

  &:not(.kne-super-select_3kjwO):hover {
    border-color: var(--super-select-input-hover-border-color, var(--primary-color));
  }

  &.kne-super-select_3kjwO {
    background: var(--super-select-input-disabled-bg, var(--bg-color-grey-2));
    color: var(--super-select-input-disabled-color, var(--font-color-grey-2));
  }
}

.kne-super-select_g8QC-.kne-super-select_g8QC- {
  color: var(--super-select-input-icon-color, var(--font-color-grey-2));
}

.kne-super-select_r3q69.kne-super-select_r3q69 {
  color: var(--super-select-input-placeholder-color, var(--font-color-grey-2));
}

.kne-super-select_704J1.kne-super-select_HYGUN .kne-super-select_temy6.kne-super-select_temy6.is-popup {
  padding: 12px;
}
```

#### 示例代码

- 基础表单示例
- 展示FormInfo、List、TableList、MultiField等基础组件的组合使用，包含普通字段、隐藏字段、多字段、列表、表格列表等多种表单元素的完整示例
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const {default: FormInfo, List, TableList, MultiField, Form, Input, TextArea, SubmitButton, ResetButton} = _FormInfo;
const {Flex, message, Switch, Space} = antd;
const {useState} = React;

const BaseExample = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        employeeId: 'EMP20240001',
        name: '张三',
        department: '技术研发部',
        position: '高级前端工程师'
    });

    // 模拟表单提交
    const handleSubmit = async (formData) => {
        setLoading(true);
        console.log('提交的表单数据:', formData);
        
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        message.success('员工信息提交成功！');
        setLoading(false);
    };

    return <Form data={formData} onSubmit={handleSubmit}>
        <FormInfo 
            title="员工基本信息" 
            subtitle="请填写员工的基本个人信息" 
            column={2}
            gap={20}
            list={[
                <Input name="employeeId" label="工号" rule="REQ" disabled />,
                <Input name="name" label="姓名" rule="REQ" placeholder="请输入员工姓名" />,
                <Input name="department" label="所属部门" rule="REQ" placeholder="例如：技术研发部" />,
                <Input name="position" label="职位" rule="REQ" placeholder="例如：高级前端工程师" />,
                <Input name="phone" label="联系电话" rule="REQ TEL" placeholder="请输入11位手机号" />,
                <Input name="email" label="邮箱" rule="REQ EMAIL" placeholder="请输入企业邮箱" />,
                <Input name="idCard" label="身份证号" rule="REQ ID_CARD" placeholder="请输入18位身份证号" />,
                <TextArea name="skills" label="技能特长" placeholder="请描述员工的专业技能" block />,
                <MultiField 
                    name="certificates" 
                    label="职业证书" 
                    field={Input} 
                    block
                    addText="添加证书"
                    placeholder="例如：PMP项目管理认证"
                />,
                <TextArea name="remarks" label="备注信息" placeholder="其他需要说明的信息" block />
            ]}
        />
        
        <List 
            title="工作经历" 
            name="workExperience"
            bordered
            itemTitle={({index, data}) => data?.companyName || &#96;工作经历 ${index + 1}&#96;}
            important
            maxLength={5}
            addText="添加工作经历"
            list={[
                <Input name="companyName" label="公司名称" rule="REQ" placeholder="例如：阿里巴巴集团" />,
                <Input name="jobTitle" label="职位名称" rule="REQ" placeholder="例如：高级开发工程师" />,
                <Input name="workYears" label="工作年限" rule="REQ" placeholder="例如：3年" />,
                <TextArea name="workDescription" label="工作描述" placeholder="请描述主要工作内容和成就" block />,
                <List 
                    title="项目经历" 
                    name="projects"
                    bordered
                    itemTitle={({index, data}) => data?.projectName || &#96;项目 ${index + 1}&#96;}
                    list={[
                        <Input name="projectName" label="项目名称" rule="REQ" placeholder="例如：双十一活动系统" />,
                        <Input name="projectRole" label="担任角色" rule="REQ" placeholder="例如：技术负责人" />,
                        <TextArea name="projectDescription" label="项目描述" placeholder="项目背景、职责和成果" block />
                    ]}
                    block
                />
            ]}
        />
        
        <TableList 
            title="家庭成员信息" 
            name="familyMembers"
            itemTitle={({index}) => &#96;家庭成员 ${index + 1}&#96;}
            maxLength={10}
            addText="添加家庭成员"
            list={[
                <Input name="memberName" label="姓名" rule="REQ" placeholder="家庭成员姓名" />,
                <Input name="relationship" label="关系" rule="REQ" placeholder="例如：配偶、子女" />,
                <Input name="memberPhone" label="联系电话" rule="TEL" placeholder="联系电话" />,
                <Input name="workUnit" label="工作单位" placeholder="工作单位名称" />
            ]}
        />
        
        <FormInfo 
            title="紧急联系人" 
            column={3}
            list={[
                <Input name="emergencyContact" label="姓名" rule="REQ" placeholder="紧急联系人姓名" />,
                <Input name="emergencyRelation" label="关系" rule="REQ" placeholder="与员工关系" />,
                <Input name="emergencyPhone" label="电话" rule="REQ TEL" placeholder="联系电话" />
            ]}
        />
        
        <Flex justify="center" gap={12} style={{marginTop: 24}}>
            <SubmitButton loading={loading}>提交信息</SubmitButton>
            <ResetButton>重置表单</ResetButton>
        </Flex>
    </Form>;
};

render(<BaseExample/>);

```

- 混合场景（FormInfo / List / TableList / MultiField / Steps）
- 对齐 form-creator 预览的五种模块同屏组合：验收 TableList 列最小宽度与操作列 sticky、Steps 标题随文字且连线最大 40px、List 默认无边框等
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const {
  default: FormInfo,
  List,
  TableList,
  MultiField,
  Form,
  Steps,
  Input,
  TextArea,
  Select,
  SubmitButton,
  ResetButton
} = _FormInfo;
const {Flex, message} = antd;
const {useState} = React;

/**
 * 混合场景：FormInfo / List / TableList / MultiField / Steps（嵌入父 Form）
 * 验收：TableList 列宽与 sticky、Steps 样式、下一步校验、提交失败跳步、重置回第一步。
 */
const MixedExample = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async data => {
    setLoading(true);
    console.log('混合表单提交:', data);
    await new Promise(resolve => setTimeout(resolve, 600));
    message.success('提交成功');
    setLoading(false);
  };

  return (
    <Form
      data={{
        name: '张三',
        mobile: '13800138000',
        workExperiences: [{company: '示例公司', title: '前端'}],
        educations: [{school: '示例大学', major: '计算机', degree: 'bachelor'}],
        backupContacts: ['']
      }}
      onSubmit={handleSubmit}
    >
      <FormInfo
        title="基本信息"
        subtitle="请先填写基础资料"
        column={2}
        list={[
          <Input name="name" label="姓名" rule="REQ" placeholder="请输入姓名" />,
          <Input name="mobile" label="手机号" rule="REQ TEL" placeholder="请输入手机号" />,
          <Select
            name="gender"
            label="性别"
            rule="REQ"
            placeholder="请选择"
            options={[
              {label: '男', value: 'male'},
              {label: '女', value: 'female'}
            ]}
          />,
          <TextArea name="remark" label="备注" block placeholder="补充说明" />
        ]}
      />

      <List
        title="工作经历"
        name="workExperiences"
        addText="添加工作经历"
        minLength={1}
        itemTitle={({index, data}) => data?.company || &#96;工作经历 ${index + 1}&#96;}
        list={[
          <Input name="company" label="公司" rule="REQ" placeholder="请输入公司名称" />,
          <Input name="title" label="职位" rule="REQ" placeholder="请输入职位" />,
          <Input name="startDate" label="入职时间" placeholder="例如：2020-01" />
        ]}
      />

      <TableList
        title="教育经历"
        name="educations"
        addText="添加教育经历"
        bordered
        list={[
          <Input name="school" label="学校" rule="REQ" placeholder="请输入学校" />,
          <Input name="major" label="专业" placeholder="请输入专业" />,
          <Select
            name="degree"
            label="学历"
            placeholder="请选择"
            options={[
              {label: '本科', value: 'bachelor'},
              {label: '硕士', value: 'master'},
              {label: '博士', value: 'doctor'}
            ]}
          />
        ]}
      />

      <FormInfo
        title="备用联系方式"
        column={1}
        list={[
          <MultiField
            name="backupContacts"
            label="联系方式"
            field={Input}
            block
            minLength={1}
            maxLength={3}
            placeholder="请输入联系方式"
          />
        ]}
      />

      <Steps
        title="入职补充信息"
        bordered
        items={[
          {
            title: '账号信息',
            column: 2,
            list: [
              <Input name="email" label="邮箱" rule="REQ EMAIL" placeholder="请输入邮箱" />,
              <Input name="employeeNo" label="工号" placeholder="选填" />
            ]
          },
          {
            title: '紧急联系人',
            column: 2,
            list: [
              <Input name="emergencyName" label="联系人" rule="REQ" placeholder="请输入姓名" />,
              <Input name="emergencyMobile" label="联系电话" rule="REQ TEL" placeholder="请输入手机号" />,
              <Select
                name="emergencyRelation"
                label="关系"
                placeholder="请选择"
                options={[
                  {label: '父母', value: 'parent'},
                  {label: '配偶', value: 'spouse'},
                  {label: '子女', value: 'child'},
                  {label: '其他', value: 'other'}
                ]}
              />
            ]
          },
          {
            title: '其他说明',
            column: 1,
            list: [
              <TextArea name="onboardNote" label="补充说明" block placeholder="如有特殊需求请填写" />
            ]
          }
        ]}
      />

      <Flex justify="center" gap={12} style={{marginTop: 24}}>
        <SubmitButton loading={loading}>提交</SubmitButton>
        <ResetButton>重置</ResetButton>
      </Flex>
    </Form>
  );
};

render(<MixedExample />);

```

- 超多层列表嵌套
- 第 1～4 级常规嵌套；第 5 级起同宽无缩进，仅第 5 级保留左侧色条；标签可展开/收起；子项 hover 高亮；可切换边框
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const { default: FormInfo, List, Form, Input, TextArea, SubmitButton, ResetButton } = _FormInfo;
const { Flex, message, Alert, Space, Switch } = antd;
const { useState } = React;

/**
 * 第 1～4 级：常规嵌套样式
 * 第 5 级起（子步骤…）：nest-beyond 满宽同宽；仅第 5 级保留左侧色条
 */
const NestedDeepExample = () => {
  const [bordered, setBordered] = useState(true);

  const handleSubmit = data => {
    console.log('深层嵌套提交:', data);
    message.success('提交成功');
  };

  return (
    <Flex vertical gap={16}>
      <Alert
        type="info"
        showIcon
        message="超多层列表嵌套"
        description="第 1～4 级（部门→小组→成员→任务）为常规嵌套；从第 5 级「子步骤」起同宽无缩进，仅第 5 级保留左侧色条。第 5 级起标签可展开/收起（样式隐藏、不删 DOM），子项 hover 高亮当前范围。"
      />
      <Space>
        <span>边框模式：</span>
        <Switch checked={bordered} onChange={setBordered} />
      </Space>
      <Form
        key={bordered ? 'bordered' : 'plain'}
        data={{
          departments: [
            {
              name: '研发中心',
              teams: [
                {
                  name: '前端组',
                  members: [
                    {
                      name: '张三',
                      role: '工程师',
                      email: 'zhangsan@example.com',
                      city: '上海',
                      tasks: [
                        {
                          title: '表单搭建',
                          note: '嵌套列表样式',
                          steps: [
                            {
                              name: '样式验收',
                              checks: [
                                {
                                  label: '满宽色条',
                                  remarks: [{ content: '第 5 层起不再靠缩进表示包含' }]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }}
        onSubmit={handleSubmit}
      >
        <List
          title="组织架构（第 1 级）"
          name="departments"
          addText="添加部门"
          bordered={bordered}
          minLength={1}
          itemTitle={({ data, index }) => data?.name || &#96;部门 ${index + 1}&#96;}
          list={[
            <Input name="name" label="部门名称" rule="REQ" placeholder="例如：研发中心" />,
            <List
              title="下属小组（第 2 级）"
              name="teams"
              addText="添加小组"
              bordered={bordered}
              minLength={1}
              itemTitle={({ data, index }) => data?.name || &#96;小组 ${index + 1}&#96;}
              list={[
                <Input name="name" label="小组名称" rule="REQ" placeholder="例如：前端组" />,
                <List
                  title="小组成员（第 3 级）"
                  name="members"
                  addText="添加成员"
                  bordered={bordered}
                  minLength={1}
                  itemTitle={({ data, index }) => data?.name || &#96;成员 ${index + 1}&#96;}
                  list={[
                    <Input name="name" label="姓名" rule="REQ" placeholder="姓名" />,
                    <Input name="role" label="角色" placeholder="例如：工程师" />,
                    <FormInfo
                      title="联系资料"
                      column={2}
                      bordered={bordered}
                      list={[
                        <Input name="email" label="邮箱" placeholder="name@example.com" />,
                        <Input name="city" label="城市" placeholder="所在城市" />
                      ]}
                    />,
                    <List
                      title="任务明细（第 4 级）"
                      name="tasks"
                      addText="添加任务"
                      bordered={bordered}
                      list={[
                        <Input name="title" label="任务" rule="REQ" placeholder="任务名称" />,
                        <TextArea name="note" label="备注" block placeholder="补充说明" />,
                        <List
                          title="子步骤（第 5 级·满宽色条）"
                          name="steps"
                          addText="添加步骤"
                          bordered={bordered}
                          itemTitle={({ data, index }) => data?.name || &#96;步骤 ${index + 1}&#96;}
                          list={[
                            <Input name="name" label="步骤名" rule="REQ" placeholder="例如：样式验收" />,
                            <List
                              title="检查项（第 6 级）"
                              name="checks"
                              addText="添加检查项"
                              bordered={bordered}
                              itemTitle={({ data, index }) => data?.label || &#96;检查 ${index + 1}&#96;}
                              list={[
                                <Input name="label" label="检查点" rule="REQ" placeholder="例如：满宽色条" />,
                                <List
                                  title="备注条（第 7 级）"
                                  name="remarks"
                                  addText="添加备注"
                                  bordered={bordered}
                                  list={[
                                    <TextArea name="content" label="说明" block placeholder="更深层级仍保持内容区宽度" />
                                  ]}
                                />
                              ]}
                            />
                          ]}
                        />
                      ]}
                    />
                  ]}
                />
              ]}
            />
          ]}
        />
        <Flex justify="center" gap={16}>
          <SubmitButton>提交</SubmitButton>
          <ResetButton>重置</ResetButton>
        </Flex>
      </Form>
    </Flex>
  );
};

render(<NestedDeepExample />);

```

- 行内编辑列表（EditableList）
- 大数据量列表场景：每行只读摘要展示，点击编辑切换为独立表单，保存后整体写回父表单字段；通过 addPosition 控制底部追加 / 标题右侧插入首项 / 两处都显示，支持 maxHeight 超出滚动（默认 600px，可关闭）、minLength / maxLength、编辑中阻止父表单提交、嵌套 List 编辑
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const { default: FormInfo, EditableList, List, Form, Input, TextArea, SubmitButton } = _FormInfo;
const { Flex, message, Space, Switch, Tag, Alert, Segmented } = antd;
const { useMemo, useState } = React;

const createTasks = count =>
  Array.from({ length: count }, (_, index) => ({
    id: &#96;task-${index + 1}&#96;,
    taskName: &#96;岗位核心任务 ${index + 1}&#96;,
    taskCode: &#96;T${String(index + 1).padStart(3, '0')}&#96;,
    frequency: ['每日', '每周', '每月'][index % 3],
    description: '负责梳理业务需求，输出技术方案并推动落地，保证交付质量与进度',
    evidence: [{ source: 'JD 原文', content: '具备独立完成复杂需求的能力' }]
  }));

const EditableListExample = () => {
  const [large, setLarge] = useState(false);
  const [editing, setEditing] = useState(false);
  const [addPosition, setAddPosition] = useState('bottom');
  const [limitHeight, setLimitHeight] = useState(true);
  const data = useMemo(() => ({ positionName: '高级前端工程师', tasks: createTasks(large ? 200 : 3) }), [large]);

  return (
    <Flex vertical gap={16}>
      <Space>
        <span>200 条数据：</span>
        <Switch checked={large} onChange={setLarge} />
        <span>添加按钮位置：</span>
        <Segmented
          value={addPosition}
          onChange={setAddPosition}
          options={[
            { label: '底部追加 bottom', value: 'bottom' },
            { label: '标题插入首项 top', value: 'top' },
            { label: '两处 both', value: 'both' }
          ]}
        />
        <span>最大高度 600px：</span>
        <Switch checked={limitHeight} onChange={setLimitHeight} />
        {editing ? <Tag color="processing">编辑中</Tag> : null}
      </Space>
      <Alert type="info" showIcon message="父表单只注册 tasks 一个字段，子字段仅在当前编辑行的独立表单中注册；编辑中提交父表单会提示先保存或取消。" />
      <Form
        key={large ? 'large' : 'small'}
        data={data}
        onSubmit={formData => {
          console.log(formData);
          message.success(&#96;提交成功，共 ${formData.tasks.length} 条 Task&#96;);
        }}
      >
        <FormInfo title="岗位信息" list={[<Input name="positionName" label="岗位名称" rule="REQ" />]} />
        <EditableList
          name="tasks"
          title="Task 列表"
          addPosition={addPosition}
          maxHeight={limitHeight ? 600 : false}
          minLength={1}
          maxLength={500}
          column={2}
          itemTitle={({ data }) => data?.taskName}
          createItem={() => ({ id: &#96;task-${Date.now()}&#96;, frequency: '每周' })}
          onEditingChange={setEditing}
          list={[
            <Input name="taskName" label="任务名称" rule="REQ" />,
            <Input name="taskCode" label="任务编号" rule="REQ" />,
            <Input name="frequency" label="执行频率" />,
            <TextArea name="description" label="任务描述" block />,
            <List name="evidence" title="分析依据" itemTitle={({ index }) => &#96;依据 ${index + 1}&#96;} list={[<Input name="source" label="来源" />, <TextArea name="content" label="内容" block />]} />
          ]}
        />
        <Flex justify="flex-end">
          <SubmitButton>提交</SubmitButton>
        </Flex>
      </Form>
    </Flex>
  );
};

render(<EditableListExample />);

```

- 矩阵量表（MatrixScale）
- 每一行都是同一个字段，field 与 MultiField 一样可自行传入：options 作列的单选 / 多选矩阵（RadioGroup、CheckboxGroup），field={Rate} 每行一个字段的评分矩阵，columns 每格一个字段的数值 / 填空矩阵（InputNumber、Input）；演示必填、选填、bordered，列多时横向滚动且行标题列 sticky，移动端纵向排列
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const { default: FormInfo, MatrixScale, Form, Input, InputNumber, Rate, CheckboxGroup, SubmitButton, ResetButton } = _FormInfo;
const { Flex, message } = antd;

const timeShareOptions = [
  { label: '几乎没有（0%）', value: 'none' },
  { label: '少量（1%-20%）', value: 'little' },
  { label: '较少（21%-40%）', value: 'less' },
  { label: '约一半（41%-60%）', value: 'half' },
  { label: '较多（61%-80%）', value: 'more' },
  { label: '大部分（81%-100%）', value: 'most' }
];

const activityRows = [
  { label: '工作/学习', name: 'work' },
  { label: '通勤', name: 'commute' },
  { label: '家务/生活事务', name: 'housework' },
  { label: '休闲娱乐', name: 'leisure' },
  { label: '社交沟通', name: 'social' },
  { label: '运动锻炼', name: 'exercise' },
  { label: '睡眠休息', name: 'sleep' }
];

const satisfactionOptions = [
  { label: '非常不满意', value: 1 },
  { label: '不满意', value: 2 },
  { label: '一般', value: 3 },
  { label: '满意', value: 4 },
  { label: '非常满意', value: 5 }
];

const channelOptions = [
  { label: '手机', value: 'mobile' },
  { label: '电脑', value: 'pc' },
  { label: '平板', value: 'pad' },
  { label: '电视', value: 'tv' }
];

const BaseExample = () => {
  return (
    <Form
      data={{ timeShare: { work: 'most', sleep: 'half' } }}
      onSubmit={data => {
        console.log(data);
        message.success('提交成功，数据见控制台');
      }}
    >
      <FormInfo title="基本信息" list={[<Input name="nickname" label="昵称" rule="REQ" />]} />
      <MatrixScale title="一天中各项活动的时间占比" name="timeShare" rowTitle="活动" rule="REQ" rows={activityRows} options={timeShareOptions} />
      <MatrixScale
        title="对以下服务的满意度（选填）"
        name="satisfaction"
        rowTitle="服务"
        bordered
        rows={[
          { label: '物流配送', name: 'delivery' },
          { label: '售后服务', name: 'afterSale' },
          { label: '商品质量', name: 'quality' }
        ]}
        options={satisfactionOptions}
      />
      <MatrixScale
        title="以下场景常用的设备（多选）"
        name="devices"
        rowTitle="场景"
        field={CheckboxGroup}
        rule="REQ"
        rows={[
          { label: '办公', name: 'office' },
          { label: '看视频', name: 'video' },
          { label: '阅读', name: 'reading' }
        ]}
        options={channelOptions}
      />
      <MatrixScale
        title="从各维度为课程打分（评分矩阵）"
        name="courseRate"
        rowTitle="课程"
        field={Rate}
        rule="REQ"
        rows={[
          { label: '前端工程化', name: 'frontend' },
          { label: '数据结构', name: 'algorithm' },
          { label: '产品思维', name: 'product' }
        ]}
        columns={[
          { label: '内容质量', name: 'content' },
          { label: '讲师表达', name: 'teacher' },
          { label: '实用性', name: 'practical' },
          { label: '推荐意愿', name: 'recommend' }
        ]}
      />
      <MatrixScale
        title="整体满意度（每行一个字段）"
        name="overallRate"
        rowTitle="课程"
        field={Rate}
        rows={[
          { label: '前端工程化', name: 'frontend' },
          { label: '数据结构', name: 'algorithm' }
        ]}
      />
      <MatrixScale
        title="近一周每天的时长（小时）"
        name="weekHours"
        rowTitle="项目"
        field={InputNumber}
        rule="REQ"
        min={0}
        max={24}
        placeholder="小时"
        rows={[
          { label: '工作', name: 'work' },
          { label: '运动', name: 'exercise' }
        ]}
        columns={[
          { label: '周一', name: 'mon' },
          { label: '周二', name: 'tue' },
          { label: '周三', name: 'wed' },
          { label: '周四', name: 'thu' },
          { label: '周五', name: 'fri' }
        ]}
      />
      <MatrixScale
        title="列比例 1:2:1（中间列更宽；可缩小窗口横向滚动看行标题阴影）"
        name="columnRatio"
        rowTitle="维度"
        rowTitleWidth={120}
        field={Input}
        placeholder="请输入"
        rows={[
          { label: '指标 A', name: 'a' },
          { label: '指标 B', name: 'b' }
        ]}
        columns={[
          { label: '列 A（比例 1）', name: 'a', span: 1 },
          { label: '列 B（比例 2）', name: 'b', span: 2 },
          { label: '列 C（比例 1）', name: 'c', span: 1 }
        ]}
      />
      <MatrixScale
        title="家庭成员信息（填空矩阵）"
        name="family"
        rowTitle="成员"
        field={Input}
        placeholder="请输入"
        rows={[
          { label: '父亲', name: 'father' },
          { label: '母亲', name: 'mother' }
        ]}
        columns={[
          { label: '姓名', name: 'name' },
          { label: '职业', name: 'job' },
          { label: '联系电话', name: 'phone' }
        ]}
      />
      <Flex justify="center" gap={8}>
        <ResetButton>重置</ResetButton>
        <SubmitButton>提交</SubmitButton>
      </Flex>
    </Form>
  );
};

render(<BaseExample />);

```

- 模态框表单示例
- 演示FormModal组件的使用，展示如何在弹窗中展示表单，支持表单数据初始化和提交后的自动关闭功能
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const {default: FormInfo, FormModal, List, Input, TextArea, SubmitButton} = _FormInfo;
const {useState} = React;
const {Button, Space, message, Switch} = antd;

const BaseExample = () => {
    const [open, onOpenChange] = useState(false);
    const [autoClose, setAutoClose] = useState(true);
    const [loading, setLoading] = useState(false);

    // 模拟编辑的员工数据
    const [employeeData, setEmployeeData] = useState({
        id: 'EMP20240001',
        name: '李四',
        employeeNo: 'EMP001',
        department: '产品部',
        position: '产品经理',
        phone: '13800138000',
        email: 'lisi@company.com',
        entryDate: '2024-01-15',
        workExperience: [
            {
                companyName: '腾讯科技',
                jobTitle: '产品经理',
                workYears: '2年',
                workDescription: '负责社交产品的规划与设计'
            }
        ]
    });

    // 表单提交处理
    const handleSubmit = async (formData) => {
        setLoading(true);
        console.log('提交的员工数据:', formData);
        
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        message.success('员工信息更新成功！');
        setLoading(false);
        
        // 如果autoClose为true，会自动关闭，否则需要手动关闭
        if (!autoClose) {
            // 可以在这里执行其他操作后再手动关闭
            setTimeout(() => onOpenChange(false), 500);
        }
    };

    // 自定义底部按钮
    const customFooter = (submitProps) => (
        <Space>
            <Button onClick={() => onOpenChange(false)}>取消</Button>
            <Button 
                type="primary" 
                loading={submitProps.loading}
                onClick={submitProps.onSubmit}
            >
                保存并继续编辑
            </Button>
            <Button 
                type="primary" 
                loading={submitProps.loading}
                onClick={() => {
                    submitProps.onSubmit();
                }}
            >
                保存并关闭
            </Button>
        </Space>
    );

    return <>
        <Space orientation="vertical" size="middle">
            <div>
                <Space>
                    <span>自动关闭:</span>
                    <Switch checked={autoClose} onChange={setAutoClose} />
                </Space>
            </div>
            <Button type="primary" onClick={() => onOpenChange(true)}>
                编辑员工信息
            </Button>
        </Space>

        {/* 标准用法 */}
        <FormModal 
            title="编辑员工信息"
            open={open} 
            onCancel={() => onOpenChange(false)}
            formProps={{
                data: employeeData,
                onSubmit: handleSubmit
            }}
            autoClose={autoClose}
            okText="保存"
            cancelText="取消"
            okType="primary"
            width={800}
            okButtonProps={{
                loading: loading
            }}
        >
            <FormInfo bordered
                title="基本信息" 
                column={2}
                list={[
                    <Input name="employeeNo" label="工号" rule="REQ" disabled />,
                    <Input name="name" label="姓名" rule="REQ" placeholder="请输入员工姓名" />,
                    <Input name="department" label="部门" rule="REQ" placeholder="所属部门" />,
                    <Input name="position" label="职位" rule="REQ" placeholder="职位名称" />,
                    <Input name="phone" label="手机号" rule="REQ TEL" placeholder="11位手机号" />,
                    <Input name="email" label="邮箱" rule="EMAIL" placeholder="企业邮箱" />,
                    <Input name="entryDate" label="入职日期" placeholder="入职日期" />,
                    <TextArea name="remarks" label="备注" placeholder="备注信息" block />
                ]}
            />
            <List
                title="工作经历" 
                name="workExperience"
                bordered
                itemTitle={({index, data}) => data?.companyName || &#96;工作经历 ${index + 1}&#96;}
                important
                maxLength={5}
                addText="添加工作经历"
                list={[
                    <Input name="companyName" label="公司名称" rule="REQ" placeholder="公司全称" />,
                    <Input name="jobTitle" label="职位" rule="REQ" placeholder="职位名称" />,
                    <Input name="workYears" label="工作年限" placeholder="例如：3年" />,
                    <TextArea name="workDescription" label="工作描述" placeholder="主要工作内容" block />
                ]}
            />
        </FormModal>
    </>;
};

render(<BaseExample/>);

```

- 步骤表单示例
- 展示FormSteps组件的水平布局和垂直布局两种使用方式，演示多步骤表单的流程控制和步骤管理
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const {default: FormInfo, FormSteps, List, Input, TextArea, SubmitButton, CancelButton} = _FormInfo;
const {Flex, Divider, message, Button, Space, Card, Switch, Alert} = antd;
const {useState} = React;

const BaseExample = () => {
    const [loading, setLoading] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [autoStep, setAutoStep] = useState(true);

    // 员工入职办理流程数据
    const onboardingData = {
        // 第一步：个人信息
        employeeName: '王五',
        employeeId: 'EMP20240023',
        idCard: '110101199001011234',
        gender: '男',
        birthday: '1990-01-01',
        phone: '13900139000',
        email: 'wangwu@company.com',
        education: '本科',
        graduateSchool: '北京大学',
        major: '计算机科学与技术',
        
        // 第二步：岗位信息
        department: '技术研发部',
        position: '前端开发工程师',
        level: 'P6',
        entryDate: '2024-03-04',
        probationPeriod: '3个月',
        salary: '面议',
        workLocation: '北京总部',
        
        // 第三步：银行账户
        bankName: '中国工商银行',
        bankAccount: '6222021234567890123',
        bankBranch: '北京朝阳支行',
        
        // 第四步：紧急联系人
        emergencyContacts: [
            {
                name: '王母',
                relationship: '母亲',
                phone: '13800138001'
            }
        ]
    };

    // 步骤变更回调
    const handleStepChange = (current, formData) => {
        console.log(&#96;切换到第 ${current + 1} 步，表单数据:&#96;, formData);
        setCurrentStep(current);
    };

    // 流程完成回调
    const handleComplete = async (formData) => {
        setLoading(true);
        console.log('入职办理完成，最终数据:', formData);
        
        // 模拟API提交
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        message.success('入职办理完成！欢迎加入公司！');
        setLoading(false);
    };

    return (
        <Flex vertical gap={24}>
            {/* 配置面板 */}
            <Card title="配置选项" size="small">
                <Space>
                    <span>自动切换步骤:</span>
                    <Switch checked={autoStep} onChange={setAutoStep} />
                    <Divider type="vertical" />
                    <span>当前步骤: 第 {currentStep + 1} 步</span>
                </Space>
            </Card>

            {/* 水平方向步骤表单 */}
            <Card title="员工入职办理流程（水平布局）">
                <FormSteps 
                    items={[{
                        title: '个人信息',
                        formProps: {
                            data: onboardingData
                        },
                        children: (
                            <>
                                <Alert 
                                    message="请填写员工基本个人信息" 
                                    type="info" 
                                    showIcon 
                                    style={{marginBottom: 16}}
                                />
                                <FormInfo 
                                    title="个人资料" 
                                    column={2}
                                    list={[
                                        <Input name="employeeName" label="姓名" rule="REQ" placeholder="员工姓名" />,
                                        <Input name="employeeId" label="工号" rule="REQ" disabled />,
                                        <Input name="idCard" label="身份证号" rule="REQ ID_CARD" placeholder="18位身份证号" />,
                                        <Input name="gender" label="性别" rule="REQ" placeholder="男/女" />,
                                        <Input name="birthday" label="出生日期" placeholder="例如：1990-01-01" />,
                                        <Input name="phone" label="手机号" rule="REQ TEL" placeholder="11位手机号" />,
                                        <Input name="email" label="邮箱" rule="EMAIL" placeholder="个人邮箱" />,
                                        <Input name="education" label="学历" rule="REQ" placeholder="例如：本科、硕士" />,
                                        <Input name="graduateSchool" label="毕业院校" placeholder="学校名称" />,
                                        <Input name="major" label="专业" placeholder="所学专业" />
                                    ]}
                                />
                                <Flex justify="center" gap={8} style={{marginTop: 16}}>
                                    <CancelButton>取消</CancelButton>
                                    <SubmitButton>下一步</SubmitButton>
                                </Flex>
                            </>
                        )
                    }, {
                        title: '岗位信息',
                        formProps: {
                            data: onboardingData
                        },
                        children: (
                            <>
                                <FormInfo 
                                    title="岗位配置" 
                                    column={2}
                                    list={[
                                        <Input name="department" label="所属部门" rule="REQ" placeholder="例如：技术研发部" />,
                                        <Input name="position" label="职位名称" rule="REQ" placeholder="职位名称" />,
                                        <Input name="level" label="职级" rule="REQ" placeholder="例如：P6、P7" />,
                                        <Input name="entryDate" label="入职日期" rule="REQ" placeholder="入职日期" />,
                                        <Input name="probationPeriod" label="试用期" placeholder="例如：3个月" />,
                                        <Input name="salary" label="薪资" placeholder="薪资信息" />,
                                        <Input name="workLocation" label="工作地点" placeholder="工作城市" />,
                                        <Input name="reportTo" label="汇报对象" placeholder="直属领导" />
                                    ]}
                                />
                                <Flex justify="center" gap={8} style={{marginTop: 16}}>
                                    <CancelButton>取消</CancelButton>
                                    <SubmitButton>下一步</SubmitButton>
                                </Flex>
                            </>
                        )
                    }, {
                        title: '银行账户',
                        formProps: {
                            data: onboardingData
                        },
                        children: (
                            <>
                                <Alert 
                                    message="银行账户信息用于工资发放，请仔细核对" 
                                    type="warning" 
                                    showIcon 
                                    style={{marginBottom: 16}}
                                />
                                <FormInfo 
                                    title="银行信息" 
                                    column={2}
                                    list={[
                                        <Input name="bankName" label="开户银行" rule="REQ" placeholder="例如：中国工商银行" />,
                                        <Input name="bankBranch" label="开户支行" rule="REQ" placeholder="支行名称" />,
                                        <Input name="bankAccount" label="银行账号" rule="REQ" placeholder="银行卡号" />,
                                        <Input name="accountName" label="账户名" rule="REQ" placeholder="持卡人姓名" />
                                    ]}
                                />
                                <Flex justify="center" gap={8} style={{marginTop: 16}}>
                                    <CancelButton>取消</CancelButton>
                                    <SubmitButton>下一步</SubmitButton>
                                </Flex>
                            </>
                        )
                    }, {
                        title: '紧急联系人',
                        formProps: {
                            data: onboardingData
                        },
                        children: (
                            <>
                                <List 
                                    title="紧急联系人列表" 
                                    name="emergencyContacts"
                                    bordered
                                    itemTitle={({index, data}) => data?.name || &#96;联系人 ${index + 1}&#96;}
                                    important
                                    maxLength={3}
                                    addText="添加联系人"
                                    list={[
                                        <Input name="name" label="姓名" rule="REQ" placeholder="联系人姓名" />,
                                        <Input name="relationship" label="关系" rule="REQ" placeholder="与员工关系" />,
                                        <Input name="phone" label="联系电话" rule="REQ TEL" placeholder="联系电话" />,
                                        <Input name="address" label="联系地址" placeholder="联系地址" />
                                    ]}
                                />
                                <Flex justify="center" gap={8} style={{marginTop: 16}}>
                                    <CancelButton>取消</CancelButton>
                                    <SubmitButton loading={loading}>完成办理</SubmitButton>
                                </Flex>
                            </>
                        )
                    }]}
                    autoStep={autoStep}
                    onChange={handleStepChange}
                    onComplete={handleComplete}
                    stepsClassName="custom-steps"
                />
            </Card>

            {/* 垂直方向步骤表单 */}
            <Card title="员工入职办理流程（垂直布局）">
                <FormSteps 
                    orientation="vertical"
                    items={[{
                        title: '个人信息',
                        formProps: {
                            data: onboardingData
                        },
                        children: (
                            <>
                                <FormInfo 
                                    title="个人资料" 
                                    column={2}
                                    list={[
                                        <Input name="employeeName" label="姓名" rule="REQ" />,
                                        <Input name="employeeId" label="工号" rule="REQ" disabled />,
                                        <Input name="idCard" label="身份证号" rule="REQ ID_CARD" />,
                                        <Input name="phone" label="手机号" rule="REQ TEL" />
                                    ]}
                                />
                                <Flex justify="center" gap={8} style={{marginTop: 16}}>
                                    <CancelButton>取消</CancelButton>
                                    <SubmitButton>下一步</SubmitButton>
                                </Flex>
                            </>
                        )
                    }, {
                        title: '岗位信息',
                        formProps: {
                            data: onboardingData
                        },
                        children: (
                            <>
                                <FormInfo 
                                    title="岗位配置" 
                                    column={2}
                                    list={[
                                        <Input name="department" label="部门" rule="REQ" />,
                                        <Input name="position" label="职位" rule="REQ" />,
                                        <Input name="entryDate" label="入职日期" rule="REQ" />
                                    ]}
                                />
                                <Flex justify="center" gap={8} style={{marginTop: 16}}>
                                    <CancelButton>取消</CancelButton>
                                    <SubmitButton>完成</SubmitButton>
                                </Flex>
                            </>
                        )
                    }]}
                    autoStep={true}
                    onComplete={handleComplete}
                />
            </Card>
        </Flex>
    );
};

render(<BaseExample/>);

```

- 模态框步骤表单示例
- 演示FormStepsModal组件的使用，结合模态框和步骤表单功能，展示在弹窗中实现复杂多步骤表单流程的完整解决方案
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const { default: FormInfo, FormStepsModal, List, Input, TextArea, Select, DatePicker } = _FormInfo;
const { Flex, Button, Space, message, Result } = antd;
const { useState } = React;

const BaseExample = () => {
  const [open, onOpenChange] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  // 模拟项目申请的初始数据
  const projectData = {
    // 第一步：项目基本信息
    projectName: '智能客服系统',
    projectType: 'internal',
    department: '技术研发中心',
    priority: 'high',
    startDate: '2024-03-01',
    endDate: '2024-08-31',
    budget: '500000',

    // 第二步：项目团队
    teamMembers: [
      {
        name: '张三',
        role: '技术负责人',
        email: 'zhangsan@company.com',
        phone: '13800138000'
      }
    ],

    // 第三步：项目详情
    background: '现有客服系统效率低下，需要引入AI技术提升服务质量',
    objectives: &#96;1. 响应时间缩短50%\n2. 客户满意度提升30%\n3. 人力成本降低40%&#96;,
    deliverables: '智能客服系统一套，包含前端界面、后台管理、AI对话引擎'
  };

  // 步骤完成回调
  const handleComplete = async (formData) => {
    setLoading(true);
    console.log('提交的项目申请数据:', formData);
    
    // 模拟API提交
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    message.success('项目申请提交成功！');
    setLoading(false);
    onOpenChange(false);
    
    // 可以在这里执行提交后的操作，如跳转到列表页
  };

  // 步骤变更回调
  const handleStepChange = (current, data) => {
    console.log(&#96;切换到第 ${current + 1} 步，当前数据:&#96;, data);
    setCurrentStep(current);
  };

  return (
    <Space orientation="vertical" size="middle">
      <Button 
        type="primary" 
        size="large"
        onClick={() => {
          setCurrentStep(0);
          onOpenChange(true);
        }}
      >
        新建项目申请
      </Button>

      <FormStepsModal
        modalProps={{ 
          open, 
          title: '项目立项申请',
          onCancel: () => onOpenChange(false),
          width: 900,
          destroyOnHidden: false
        }}
        items={[
          {
            title: '基本信息',
            formProps: {
              data: projectData
            },
            children: (
              <>
                <FormInfo 
                  title="项目基本信息" 
                  column={2}
                  list={[
                    <Input name="projectName" label="项目名称" rule="REQ" placeholder="请输入项目名称" />,
                    <Input name="projectType" label="项目类型" rule="REQ" placeholder="例如：内部项目、外部项目" />,
                    <Input name="department" label="所属部门" rule="REQ" placeholder="负责部门" />,
                    <Input name="priority" label="优先级" rule="REQ" placeholder="高、中、低" />,
                    <Input name="startDate" label="开始日期" rule="REQ" placeholder="计划开始时间" />,
                    <Input name="endDate" label="结束日期" rule="REQ" placeholder="计划结束时间" />,
                    <Input name="budget" label="预算金额" rule="REQ" placeholder="项目预算（元）" />,
                    <Input name="projectManager" label="项目经理" rule="REQ" placeholder="项目负责人" />
                  ]}
                />
                <FormInfo 
                  title="项目背景" 
                  column={1}
                  list={[
                    <TextArea 
                      name="background" 
                      label="项目背景" 
                      rule="REQ" 
                      placeholder="请描述项目背景和必要性"
                      block
                      rows={4}
                    />
                  ]}
                />
              </>
            )
          },
          {
            title: '团队配置',
            formProps: {
              data: projectData
            },
            children: (
              <>
                <FormInfo 
                  title="核心成员" 
                  column={2}
                  list={[
                    <Input name="sponsor" label="项目发起人" rule="REQ" placeholder="发起人姓名" />,
                    <Input name="sponsorDept" label="发起人部门" rule="REQ" placeholder="所属部门" />
                  ]}
                />
                <List 
                  title="项目团队成员" 
                  name="teamMembers"
                  bordered
                  itemTitle={({index, data}) => data?.name || &#96;成员 ${index + 1}&#96;}
                  important
                  maxLength={10}
                  addText="添加团队成员"
                  list={[
                    <Input name="name" label="姓名" rule="REQ" placeholder="成员姓名" />,
                    <Input name="role" label="角色" rule="REQ" placeholder="例如：开发、测试、产品" />,
                    <Input name="email" label="邮箱" rule="EMAIL" placeholder="企业邮箱" />,
                    <Input name="phone" label="手机号" rule="TEL" placeholder="联系电话" />,
                    <Input name="joinDate" label="参与时间" placeholder="加入项目时间" />,
                    <Input name="workload" label="投入比例" placeholder="例如：50%" />
                  ]}
                />
              </>
            )
          },
          {
            title: '项目详情',
            formProps: {
              data: projectData
            },
            children: (
              <>
                <FormInfo 
                  title="项目目标与交付物" 
                  column={1}
                  list={[
                    <TextArea 
                      name="objectives" 
                      label="项目目标" 
                      rule="REQ" 
                      placeholder="请列出项目的主要目标（每行一个）"
                      block
                      rows={4}
                    />,
                    <TextArea 
                      name="deliverables" 
                      label="交付物清单" 
                      rule="REQ" 
                      placeholder="项目需要交付的成果物"
                      block
                      rows={3}
                    />,
                    <TextArea 
                      name="risks" 
                      label="风险与应对" 
                      placeholder="可能存在的风险及应对措施"
                      block
                      rows={3}
                    />
                  ]}
                />
                <List 
                  title="里程碑计划" 
                  name="milestones"
                  bordered
                  itemTitle={({index, data}) => data?.milestoneName || &#96;里程碑 ${index + 1}&#96;}
                  addText="添加里程碑"
                  list={[
                    <Input name="milestoneName" label="里程碑名称" rule="REQ" placeholder="例如：需求确认" />,
                    <Input name="plannedDate" label="计划日期" rule="REQ" placeholder="预计完成日期" />,
                    <Input name="deliverable" label="交付物" placeholder="该阶段的交付物" />,
                    <TextArea name="milestoneDesc" label="说明" placeholder="里程碑说明" block />
                  ]}
                />
              </>
            )
          }
        ]}
        autoStep={true}
        completeText="提交申请"
        nextText="下一步"
        onComplete={handleComplete}
        onChange={handleStepChange}
      />
    </Space>
  );
};

render(<BaseExample />);

```

- 边框模式示例
- 演示FormInfo、List、TableList组件的bordered属性，控制卡片是否显示边框，通过开关切换对比有边框与无边框效果
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const {default: FormInfo, List, TableList, Form, Input, TextArea} = _FormInfo;
const {Flex, Switch, Space} = antd;
const {useState} = React;

const BorderedExample = () => {
    const [bordered, setBordered] = useState(true);

    return <Form data={{
        employeeId: 'EMP20240001',
        name: '张三',
        department: '技术研发部'
    }}>
        <Flex vertical gap={16}>
            <Space>
                <span>边框模式：</span>
                <Switch checked={bordered} onChange={setBordered} />
            </Space>

            <FormInfo
                title="员工基本信息"
                subtitle="bordered 控制卡片是否显示边框"
                bordered={bordered}
                column={2}
                gap={20}
                list={[
                    <Input name="employeeId" label="工号" rule="REQ" disabled />,
                    <Input name="name" label="姓名" rule="REQ" placeholder="请输入员工姓名" />,
                    <Input name="department" label="所属部门" rule="REQ" placeholder="例如：技术研发部" />,
                    <Input name="position" label="职位" rule="REQ" placeholder="例如：高级前端工程师" />
                ]}
            />
            <List
                title="工作经历（important）"
                name="workExperience"
                bordered={bordered}
                itemTitle={({index, data}) => data?.companyName || &#96;工作经历 ${index + 1}&#96;}
                important
                addText="添加工作经历"
                list={[
                    <Input name="companyName" label="公司名称" rule="REQ" placeholder="例如：阿里巴巴集团" />,
                    <Input name="jobTitle" label="职位名称" rule="REQ" placeholder="例如：高级开发工程师" />,
                    <TextArea name="workDescription" label="工作描述" placeholder="请描述主要工作内容和成就" block />
                ]}
            />

            <List
                title="教育经历（非important）"
                name="educationHistory"
                bordered={bordered}
                itemTitle={({index, data}) => data?.schoolName || &#96;教育经历 ${index + 1}&#96;}
                addText="添加教育经历"
                list={[
                    <Input name="schoolName" label="学校名称" rule="REQ" placeholder="例如：北京大学" />,
                    <Input name="major" label="专业" rule="REQ" placeholder="例如：计算机科学与技术" />,
                    <Input name="degree" label="学历" rule="REQ" placeholder="例如：本科" />
                ]}
            />
            <TableList
                title="家庭成员信息"
                name="familyMembers"
                bordered={bordered}
                addText="添加家庭成员"
                list={[
                    <Input name="memberName" label="姓名" rule="REQ" placeholder="家庭成员姓名" />,
                    <Input name="relationship" label="关系" rule="REQ" placeholder="例如：配偶、子女" />,
                    <Input name="memberPhone" label="联系电话" rule="TEL" placeholder="联系电话" />,
                    <Input name="memberCompany" label="工作单位" placeholder="工作单位名称" />,
                    <Input name="memberPosition" label="职位" placeholder="例如：工程师" />,
                    <Input name="memberIdCard" label="证件号码" placeholder="身份证号" />,
                    <Input name="memberAddress" label="居住地址" placeholder="省市区街道" />,
                    <Input name="memberEmail" label="电子邮箱" placeholder="name@example.com" />,
                    <Input name="memberEmergency" label="紧急联系" placeholder="是否紧急联系人" />
                ]}
            />
        </Flex>
    </Form>;
};

render(<BorderedExample />);

```

- 移动端布局与登录场景
- 移动端默认采用纵向卡片布局（label 在上、字段分隔线、按钮整宽、单列）；登录等场景在 Form 上传 mobile={false} 关闭布局适配，Select 弹层遮罩、16px 字号等字段级优化仍生效
- _FormInfo(@kne/current-lib_form-info),antd(antd),(@kne/current-lib_form-info/dist/index.css)

```jsx
const {default: FormInfo, Form, Input, Select, DatePicker, InputNumber, SubmitButton} = _FormInfo;
const {Flex, Card} = antd;

const MobileExample = () => {
    return (<Flex vertical gap={24}>
        <Card title="移动端自动适配（默认）：纵向卡片 + 字段分隔线" size="small">
            <Form onSubmit={data => console.log('提交请假申请', data)}>
                <FormInfo
                    title="请假申请"
                    column={2}
                    list={[
                        <Select name="leaveType" label="请假类型" rule="REQ" options={[
                            {label: '年假', value: 'annual'},
                            {label: '事假', value: 'personal'},
                            {label: '病假', value: 'sick'}
                        ]}/>,
                        <InputNumber name="days" label="请假天数" rule="REQ" min={0.5} step={0.5}/>,
                        <DatePicker name="startDate" label="开始日期" rule="REQ"/>,
                        <Input name="handover" label="工作交接人" placeholder="请输入交接人姓名"/>
                    ]}
                />
                <SubmitButton>提交申请</SubmitButton>
            </Form>
        </Card>

        <Card title="登录场景：mobile={false} 关闭移动端布局，Select 弹层遮罩等字段优化仍生效" size="small">
            <Form mobile={false} onSubmit={data => console.log('登录', data)}>
                <FormInfo
                    column={1}
                    list={[
                        <Input name="account" label="账号" rule="REQ" placeholder="手机号 / 邮箱"/>,
                        <Input.Password name="password" label="密码" rule="REQ" placeholder="请输入密码"/>,
                        <Select name="tenant" label="登录租户" options={[
                            {label: '总部', value: 'hq'},
                            {label: '华东分公司', value: 'east'}
                        ]}/>
                    ]}
                />
                <SubmitButton block>登录</SubmitButton>
            </Form>
        </Card>
    </Flex>);
};

render(<MobileExample/>);

```

- SuperSelect / SuperSelectPlus 字段
- 将 @kne/super-select（列表、表格、树、级联）与 @kne/super-select-plus（城市、职能、行业）选择器通过 @kne/react-form-helper 的 hooks.useOnChange 封装成 Field，放入 FormInfo 展示 label、必填校验、编码回显，以及下拉/弹窗两种展示模式在 PC 与移动端的表现
- _FormInfo(@kne/current-lib_form-info),_SuperSelect(@kne/super-select),_SuperSelectPlus(@kne/super-select-plus),_ReactFormHelper(@kne/react-form-helper),antd(antd),(@kne/current-lib_form-info/dist/index.css),(@kne/super-select/dist/index.css),(@kne/super-select-plus/dist/index.css)

```jsx
const { default: FormInfo, Form, SubmitButton, ResetButton } = _FormInfo;
const { default: SelectList, SelectTableList, SelectTree, SelectCascader } = _SuperSelect;
const { SelectFunction, SelectIndustry, SelectAddress } = _SuperSelectPlus;
const { hooks } = _ReactFormHelper;
const { Flex, Switch, message } = antd;
const { useState } = React;

// 把受控选择组件包装成表单 Field：label、校验、报错由 useOnChange 统一渲染
const createField = (Component, defaultProps) => {
  const FieldComponent = props => {
    const render = hooks.useOnChange(Object.assign({ style: { width: '100%' } }, defaultProps, props));
    return render(Component);
  };
  FieldComponent.Field = Component;
  return FieldComponent;
};

const SelectListField = createField(SelectList, { placeholder: '请选择' });
const SelectTableListField = createField(SelectTableList, { placeholder: '请选择' });
const SelectTreeField = createField(SelectTree, { placeholder: '请选择', valueKey: 'id', labelKey: 'name' });
const SelectCascaderField = createField(SelectCascader, { placeholder: '请选择', valueKey: 'id', labelKey: 'name', menuItemWidth: 160 });
const SelectFunctionField = createField(SelectFunction);
const SelectIndustryField = createField(SelectIndustry);
const SelectAddressField = createField(SelectAddress);

const departmentOptions = [
  { value: 'tech', label: '技术研发部' },
  { value: 'product', label: '产品设计部' },
  { value: 'operation', label: '运营管理部' },
  { value: 'hr', label: '人力资源部' },
  { value: 'finance', label: '财务部', disabled: true },
  { value: 'marketing', label: '市场营销部' }
];

const userOptions = [
  { value: 'u1', label: '张三', email: 'zhangsan@company.com' },
  { value: 'u2', label: '李四', email: 'lisi@company.com' },
  { value: 'u3', label: '王五', email: 'wangwu@company.com' },
  { value: 'u4', label: '赵六', email: 'zhaoliu@company.com' },
  { value: 'u5', label: '钱七', email: 'qianqi@company.com' }
];

const projectOptions = [
  { id: 1, name: '电商平台', count: 15, description: '在线购物平台' },
  { id: 2, name: 'OA系统', count: 8, description: '办公自动化系统', disabled: true },
  { id: 3, name: 'CRM系统', count: 10, description: '客户关系管理' },
  { id: 4, name: '数据大屏', count: 5, description: '数据可视化展示' },
  { id: 5, name: '移动APP', count: 12, description: '移动端应用' }
];

const organizationTree = [
  { id: 'root', parentId: null, name: '集团总部' },
  { id: 'tech', parentId: 'root', name: '技术中心' },
  { id: 'tech-fe', parentId: 'tech', name: '前端开发组' },
  { id: 'tech-be', parentId: 'tech', name: '后端开发组' },
  { id: 'product', parentId: 'root', name: '产品中心' },
  { id: 'product-design', parentId: 'product', name: '产品设计组' },
  { id: 'hr', parentId: 'root', name: '人力资源部' }
];

const regionData = [
  {
    id: 'guangdong',
    name: '广东省',
    children: [
      {
        id: 'guangzhou',
        name: '广州市',
        children: [
          { id: 'tianhe', name: '天河区' },
          { id: 'yuexiu', name: '越秀区' }
        ]
      },
      {
        id: 'shenzhen',
        name: '深圳市',
        children: [
          { id: 'nanshan', name: '南山区' },
          { id: 'futian', name: '福田区' }
        ]
      }
    ]
  },
  {
    id: 'zhejiang',
    name: '浙江省',
    children: [
      {
        id: 'hangzhou',
        name: '杭州市',
        children: [
          { id: 'xihu', name: '西湖区' },
          { id: 'binjiang', name: '滨江区' }
        ]
      }
    ]
  }
];

// 编辑场景：后端只返回编码，组件加载数据后自动解析 label
const initialData = {
  department: [{ value: 'tech', label: '技术研发部' }],
  city: [{ value: '010' }, { value: '020' }],
  industry: ['001']
};

const BaseExample = () => {
  const [isPopup, setIsPopup] = useState(true);

  return (
    <Flex vertical gap={16}>
      <Flex align="center" gap={12}>
        <span>展示模式：</span>
        <Switch checked={isPopup} onChange={setIsPopup} checkedChildren="下拉" unCheckedChildren="弹窗" />
      </Flex>
      <Form
        data={initialData}
        onSubmit={async data => {
          console.log('提交的表单数据:', data);
          message.success('提交成功');
        }}
      >
        <FormInfo
          title="SuperSelect 字段"
          subtitle="@kne/super-select 组件封装成 Field"
          column={2}
          list={[
            <SelectListField name="department" label="所属部门" rule="REQ" isPopup={isPopup} options={departmentOptions} />,
            <SelectListField name="owner" label="负责人" rule="REQ" single isPopup={isPopup} options={userOptions} />,
            <SelectListField
              name="members"
              label="项目成员"
              isPopup={isPopup}
              allowSelectedAll
              maxLength={3}
              options={userOptions}
              placeholder="最多选择 3 人"
              getSearchCallback={({ searchText }, item) => !searchText || item.label.includes(searchText) || item.email.includes(searchText)}
            />,
            <SelectTableListField
              name="project"
              label="关联项目"
              isPopup={isPopup}
              valueKey="id"
              labelKey="name"
              options={projectOptions}
              columns={[
                { name: 'name', title: '项目名称', span: 8 },
                { name: 'count', title: '团队人数', span: 8 },
                { name: 'description', title: '项目描述', span: 8 }
              ]}
              getSearchCallback={({ searchText }, item) => !searchText || item.name.includes(searchText)}
            />,
            <SelectTreeField name="organization" label="组织架构" isPopup={isPopup} options={organizationTree} />,
            <SelectCascaderField name="region" label="工作地区" rule="REQ" isPopup={isPopup} options={regionData} onlyAllowLastLevel />
          ]}
        />
        <FormInfo
          title="SuperSelectPlus 字段"
          subtitle="@kne/super-select-plus 业务选择器封装成 Field"
          column={2}
          list={[
            <SelectAddressField name="city" label="期望城市" rule="REQ" isPopup={isPopup} maxLength={5} />,
            <SelectAddressField name="currentCity" label="现居城市" single isPopup={isPopup} />,
            <SelectFunctionField name="function" label="期望职能" rule="REQ" isPopup={isPopup} maxLength={3} />,
            <SelectIndustryField name="industry" label="期望行业" isPopup={isPopup} />
          ]}
        />
        <Flex justify="center" gap={12} style={{ marginTop: 24 }}>
          <SubmitButton>提交</SubmitButton>
          <ResetButton>重置</ResetButton>
        </Flex>
      </Form>
    </Flex>
  );
};

render(<BaseExample />);

```

### API

#### FormInfo

基础表单分区组件，用于结构化展示一组表单项。

| 属性名    | 说明                                                                                                                         | 类型                  | 默认值 |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------ |
| column    | 列数；支持数字，或传给 `@kne/flex-box` 的配置对象                                                                            | `number \| object`    | `2`    |
| list      | 表单项列表。字段 key 由 `@kne/react-form-plus` FieldList 按 `fieldKey` / `name`（分组内 `groupId:name`）生成，不拼 list 下标 | `ReactNode[]`         | `[]`   |
| gap       | 字段间距                                                                                                                     | `number`              | `24`   |
| className | 自定义样式类名                                                                                                               | `string`              | -      |
| title     | 标题                                                                                                                         | `string \| ReactNode` | -      |
| subtitle  | 副标题                                                                                                                       | `string \| ReactNode` | -      |
| extra     | 标题栏右侧额外内容                                                                                                           | `ReactNode`           | -      |
| bordered  | 是否显示边框（透传 `InfoPage.Part`）                                                                                         | `boolean`             | -      |

#### Form

基础表单容器，封装 `@kne/react-form-antd` 的 Form。

| 属性名    | 说明                                                                                                                                                            | 类型                     | 默认值  |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ------- |
| type      | 表单类型                                                                                                                                                        | `string`                 | `inner` |
| mobile    | 传 `false` 关闭本表单的移动端布局（如登录页）：不强制单列、不套纵向卡片样式、Steps/TableList 按桌面端处理；Select 弹层遮罩、16px 字号等字段级移动端优化不受影响 | `boolean`                | -       |
| className | 自定义样式类名                                                                                                                                                  | `string`                 | -       |
| children  | 子节点                                                                                                                                                          | `ReactNode`              | -       |
| onSubmit  | 提交回调                                                                                                                                                        | `(data, ...args) => any` | -       |

其余属性透传给底层 Form。

#### FormModal

弹窗表单：在 Modal 中承载表单内容。

| 属性名                                                           | 说明                                                                                                                                     | 类型                    | 默认值    |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | --------- |
| open                                                             | 是否显示                                                                                                                                 | `boolean`               | `false`   |
| title                                                            | 弹窗标题                                                                                                                                 | `ReactNode`             | -         |
| onCancel                                                         | 关闭回调                                                                                                                                 | `() => void`            | -         |
| formProps                                                        | 透传给内部 Form 的属性（含 `data`、`onSubmit`、`mobile` 等）                                                                             | `object`                | `{}`      |
| autoClose                                                        | 提交成功后自动关闭                                                                                                                       | `boolean`               | `true`    |
| okType                                                           | 确认按钮类型                                                                                                                             | `string`                | `primary` |
| okText                                                           | 确认按钮文案                                                                                                                             | `string \| ReactNode`   | 提交      |
| cancelText                                                       | 取消按钮文案                                                                                                                             | `string \| ReactNode`   | 取消      |
| okButtonProps                                                    | 确认按钮属性                                                                                                                             | `object`                | -         |
| cancelButtonProps                                                | 取消按钮属性                                                                                                                             | `object`                | -         |
| onOk                                                             | 自定义确认逻辑                                                                                                                           | `() => void \| Promise` | -         |
| footer                                                           | 底部区域；可为函数 `({ defaultFooter, props }) => ReactNode`                                                                             | `ReactNode \| function` | -         |
| renderModal                                                      | 自定义整窗渲染。除 antd Modal 参数外，会传入 `formProps`、`cancelText`、`saveText`、`autoClose`；默认实现会剥掉这些字段再交给 antd Modal | `(props) => ReactNode`  | -         |
| modalRender                                                      | 自定义内容渲染 `({ formChildren, defaultChildren, props })`                                                                              | `function`              | -         |
| width / centered / closable / mask / destroyOnHidden / className | 透传 antd Modal                                                                                                                          | -                       | -         |

#### FormSteps

独立步骤向导：每一步自带 Form，适合多表单向导流程。导出上同时挂载 `FormSteps.Embed`（等同下方 **Steps**）。

| 属性名         | 说明                                                                                                                         | 类型                        | 默认值 |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ------ |
| items          | 步骤配置                                                                                                                     | `StepItem[]`                | `[]`   |
| current        | 受控当前步骤                                                                                                                 | `number`                    | -      |
| defaultCurrent | 默认步骤                                                                                                                     | `number`                    | `0`    |
| autoStep       | 提交成功后自动进入下一步 / 触发完成                                                                                          | `boolean`                   | `true` |
| orientation    | 步骤条方向。未指定时桌面横排、放不下自动竖排，移动端竖排；`horizontal` 强制横排；`vertical` 强制竖排                         | `string`                    | -      |
| onChange       | 步骤变化                                                                                                                     | `(current: number) => void` | -      |
| onComplete     | 最后一步完成回调，参数为各步缓存                                                                                             | `(stepCache) => void`       | -      |
| stepsClassName | 步骤条样式类名                                                                                                               | `string`                    | -      |
| className      | 外层样式类名                                                                                                                 | `string`                    | -      |
| mobile         | 传 `false` 关闭移动端布局：步骤条按桌面端处理，并透传给各步 Form（`items[].formProps.mobile` 优先）；FormStepsModal 同样支持 | `boolean`                   | -      |
| children       | 自定义包裹渲染；可为函数                                                                                                     | `ReactNode \| function`     | -      |

每个 `items[]` 项：

| 属性名    | 说明                                                                                    | 类型                    | 默认值 |
| --------- | --------------------------------------------------------------------------------------- | ----------------------- | ------ |
| title     | 步骤标题                                                                                | `string \| ReactNode`   | -      |
| formProps | 该步 Form 属性（`data`、`onSubmit` 等）                                                 | `object`                | -      |
| children  | 步骤内容；可为函数，注入 `isLastStep` / `currentStep` / `onStepChange` / `getStepCache` | `ReactNode \| function` | -      |

#### Steps（`FormSteps.Embed`）

嵌入**父级 Form** 的分步区域（不自建 Form）。字段始终挂载，随父表单一并提交。

行为约定：

- 点击「下一步」：校验当前步字段
- 父表单提交失败（`form:submit:error` / 提交未通过）：跳到首个出错步骤
- 父表单重置（`form:reset`）：回到第 0 步

独立多 Form 向导请继续使用 **FormSteps**，二者互不影响。

| 属性名                     | 说明                                                                                                 | 类型                        | 默认值          |
| -------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------- | --------------- |
| items                      | 步骤配置                                                                                             | `StepsItem[]`               | `[]`            |
| title                      | 分区标题                                                                                             | `string \| ReactNode`       | -               |
| subtitle                   | 副标题                                                                                               | `string \| ReactNode`       | -               |
| bordered                   | 是否显示边框                                                                                         | `boolean`                   | -               |
| current                    | 受控当前步骤                                                                                         | `number`                    | -               |
| defaultCurrent             | 默认步骤                                                                                             | `number`                    | `0`             |
| onChange                   | 步骤变化                                                                                             | `(current: number) => void` | -               |
| orientation                | 步骤条方向。未指定时桌面横排、放不下自动竖排，移动端竖排；`horizontal` 强制横排；`vertical` 强制竖排 | `string`                    | -               |
| showActions                | 是否显示上一步 / 下一步                                                                              | `boolean`                   | `true`          |
| prevText / nextText        | 按钮文案                                                                                             | `string \| ReactNode`       | 上一步 / 下一步 |
| prevIcon / nextIcon        | 按钮图标                                                                                             | `ReactNode`                 | -               |
| stepsClassName / className | 样式类名                                                                                             | `string`                    | -               |

每个 `items[]` 项：

| 属性名       | 说明                                         | 类型                  | 默认值 |
| ------------ | -------------------------------------------- | --------------------- | ------ |
| title        | 步骤标题                                     | `string \| ReactNode` | -      |
| list         | 字段列表（同 FormInfo.list）                 | `ReactNode[]`         | -      |
| column / gap | 传给内部 FormInfo                            | `number \| object`    | -      |
| children     | 自定义内容（与 `list` 二选一）               | `ReactNode`           | -      |
| fieldNames   | 本步校验字段名；默认从 `list` 的 `name` 收集 | `string[]`            | -      |
| key / id     | 步骤标识                                     | `string \| number`    | -      |

另导出工具方法 `validateFieldsByName(openApi, names?)`，按字段名触发校验。

#### FormStepsModal

弹窗版步骤向导（FormSteps + Modal）。

| 属性名       | 说明                                                         | 类型                  | 默认值                |
| ------------ | ------------------------------------------------------------ | --------------------- | --------------------- |
| items        | 步骤配置（同 FormSteps）                                     | `StepItem[]`          | `[]`                  |
| modalProps   | 透传 FormModal / Modal（含 `open`、`title`、`autoClose` 等） | `object`              | `{ autoClose: true }` |
| completeText | 完成按钮文案                                                 | `string \| ReactNode` | 完成                  |
| nextText     | 下一步按钮文案                                               | `string \| ReactNode` | 下一步                |
| autoStep     | 是否自动切步                                                 | `boolean`             | `true`                |
| onComplete   | 完成回调                                                     | `(data) => void`      | -                     |
| className    | 样式类名                                                     | `string`              | -                     |

#### List

动态列表表单。子项卡片默认带边框；`bordered` 控制外层 Part。移动端边框由容器查询收起，不依赖 JS 开关。

| 属性名                    | 说明                                    | 类型                  | 默认值                            |
| ------------------------- | --------------------------------------- | --------------------- | --------------------------------- |
| name                      | 字段名                                  | `string`              | -                                 |
| title                     | 列表标题                                | `string \| ReactNode` | -                                 |
| list                      | 每项内的表单项                          | `ReactNode[]`         | -                                 |
| important                 | 重要样式（子项头背景等）                | `boolean`             | `false`                           |
| bordered                  | 外层 Part 是否边框                      | `boolean`             | -                                 |
| itemTitle                 | 子项标题；`({ index, data }) => string` | `function`            | -                                 |
| addText / removeText      | 添加 / 删除文案                         | `string \| ReactNode` | 添加 / 删除                       |
| addIcon / removeIcon      | 添加 / 删除图标                         | `ReactNode`           | `PlusOutlined` / `DeleteOutlined` |
| empty                     | 空状态                                  | `ReactNode`           | `Empty`                           |
| itemClassName / className | 样式类名                                | `string`              | -                                 |
| block                     | 是否块级                                | `boolean`             | -                                 |

`SubList` 与 `List` 为同一实现。

#### TableList

表格形态的动态列表。桌面端字段列等分对齐，列过多时可横向滚动，操作列在溢出时 sticky；移动端走 `@kne/table-view` 的 `renderMobile` 卡片布局。

| 属性名               | 说明                                                                                        | 类型                            | 默认值                            |
| -------------------- | ------------------------------------------------------------------------------------------- | ------------------------------- | --------------------------------- |
| name                 | 字段名                                                                                      | `string`                        | -                                 |
| title                | 表格标题                                                                                    | `string \| ReactNode`           | -                                 |
| list                 | 列对应的表单项                                                                              | `ReactNode[]`                   | -                                 |
| bordered             | 外层 Part 是否边框                                                                          | `boolean`                       | -                                 |
| renderMobile         | 移动端渲染：`true` 默认卡片；`function` 自定义；`string` 走 table-view preset；`false` 关闭 | `boolean \| string \| function` | `true`                            |
| addText / removeText | 添加 / 删除文案                                                                             | `string \| ReactNode`           | 添加 / 删除                       |
| addIcon / removeIcon | 添加 / 删除图标                                                                             | `ReactNode`                     | `PlusOutlined` / `DeleteOutlined` |
| empty                | 空状态                                                                                      | `ReactNode`                     | `Empty`                           |
| itemTitle            | 子项标题函数                                                                                | `function`                      | -                                 |
| className            | 样式类名                                                                                    | `string`                        | -                                 |

#### EditableList

行内编辑列表。每行默认只读展示摘要，点击编辑后该行切换为独立表单，保存时把整行数据写回父表单的单一数组字段；通过 `addPosition` 控制在底部追加或在标题右侧插入到第一项。子字段只注册在当前编辑行的独立表单中，父表单只注册一个字段，适合 `List` 数据量大导致卡顿的场景。编辑中提交父表单会校验失败，提示先保存或取消。

| 属性名                          | 说明                                                                                                    | 类型                          | 默认值                                             |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------- | -------------------------------------------------- |
| name                            | 字段名，值为数组                                                                                        | `string`                      | -                                                  |
| title                           | 列表标题                                                                                                | `string \| ReactNode`         | -                                                  |
| list                            | 编辑态独立表单内的表单项；默认摘要取其中带 `label` 的非嵌套字段                                         | `ReactNode[]`                 | -                                                  |
| column                          | 编辑态表单列数                                                                                          | `number`                      | -                                                  |
| itemTitle                       | 行标题；`({ index, data }) => ReactNode`                                                                | `function`                    | -                                                  |
| renderItem                      | 自定义只读行内容；`(item, { index }) => ReactNode`                                                      | `function`                    | 字段摘要                                           |
| createItem                      | 点击添加时新项的初始数据                                                                                | `() => object`                | `() => ({})`                                       |
| rowKey                          | 行唯一键字段名或函数；缺省取 `id`，再退化为索引                                                         | `string \| function`          | `id`                                               |
| addPosition                     | 添加按钮位置：`bottom` 列表底部，新项追加到末尾；`top` 标题最右侧，新项插入到第一项；`both` 两处都显示  | `'bottom' \| 'top' \| 'both'` | `bottom`                                           |
| maxHeight                       | 行区域最大高度，超出后区域内滚动（底部添加按钮不随之滚动）；数字为 px，字符串为 CSS 值，传 `false` 关闭 | `number \| string \| false`   | `600`                                              |
| minLength                       | 最少条数；不足时父表单校验失败并禁用删除                                                                | `number`                      | `0`                                                |
| maxLength                       | 最多条数；达到后隐藏添加按钮                                                                            | `number`                      | -                                                  |
| rule                            | 自定义校验；`(value, context) => { result, errMsg }`                                                    | `function`                    | -                                                  |
| important                       | 必填标记                                                                                                | `boolean`                     | `minLength > 0`                                    |
| onEditingChange                 | 进入 / 退出编辑态回调                                                                                   | `(isEditing) => void`         | -                                                  |
| editingErrMsg                   | 编辑中提交父表单的错误文案                                                                              | `string`                      | 请先保存或取消正在编辑的项                         |
| minLengthErrMsg                 | 条数不足的错误文案                                                                                      | `string`                      | 至少需要 {count} 项                                |
| bordered                        | 外层 Part 是否边框                                                                                      | `boolean`                     | -                                                  |
| addText / editText / removeText | 添加 / 编辑 / 删除文案                                                                                  | `string \| ReactNode`         | 添加 / 编辑 / 删除                                 |
| saveText / cancelText           | 编辑态保存 / 取消文案                                                                                   | `string \| ReactNode`         | 保存 / 取消                                        |
| addIcon / editIcon / removeIcon | 图标                                                                                                    | `ReactNode`                   | `PlusOutlined` / `EditOutlined` / `DeleteOutlined` |
| empty                           | 空状态                                                                                                  | `ReactNode`                   | `Empty`                                            |
| className                       | 样式类名                                                                                                | `string`                      | -                                                  |

#### MatrixScale

矩阵量表。每一行都是同一个字段，`field` 与 `MultiField` 一样可传任意字段组件（`RadioGroup`、`CheckboxGroup`、`Input`、`InputNumber`、`Rate` 等），其余属性（`rule`、`placeholder` 等）透传给每个字段。按传参分三种形态：

- 传 `options`：选项组类字段，选项作为列，值为 `{ [row.name]: optionValue }`（单选 / 多选矩阵）
- 传 `columns`：每个单元格一个字段，值为 `{ [row.name]: { [column.name]: value } }`（填空 / 数值矩阵）
- 都不传：每行一个字段，值为 `{ [row.name]: value }`（如评分矩阵 `field={Rate}`）

桌面端表头与各行列宽对齐，列过多时横向滚动、行标题列 sticky；横向滚动后固定列右侧出现阴影（类 antd Table `ping-left`）。列宽语义对齐 `@kne/table-view`：`width` 定宽，`span` 为 fr 显示比例，`min` 为最小宽度。移动端每行退回普通字段纵向排列。

| 属性名        | 说明                                                                  | 类型                                                                   | 默认值       |
| ------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------ |
| name          | 字段名                                                                | `string`                                                               | -            |
| title         | 量表标题                                                              | `string \| ReactNode`                                                  | -            |
| rowTitle      | 表头首列标题                                                          | `ReactNode`                                                            | -            |
| rowTitleWidth | 问题列（行标题列）最小宽度（px）；sticky，横向滚动时右侧连续阴影      | `number \| string`                                                     | `160`        |
| rows          | 行配置                                                                | `{ label: ReactNode; name: string }[]`                                 | `[]`         |
| options       | 选项组类字段的选项（作为列），每行共用；可带 `width` / `span` / `min` | `{ label: ReactNode; value: string \| number; width?; span?; min? }[]` | -            |
| columns       | 单元格列配置，传入后每格一个字段；可带 `width` / `span` / `min`       | `{ label: ReactNode; name: string; width?; span?; min? }[]`            | -            |
| field         | 每行 / 每格使用的字段组件                                             | `ComponentType`                                                        | `RadioGroup` |
| rule          | 字段校验规则，如 `REQ` 表示每行（每格）必填                           | `string \| function`                                                   | -            |
| bordered      | 外层 Part 是否边框                                                    | `boolean`                                                              | -            |
| className     | 样式类名                                                              | `string`                                                               | -            |

#### MultiField

同一字段可动态增减多条（同类型控件）。

| 属性名               | 说明                               | 类型                         | 默认值                            |
| -------------------- | ---------------------------------- | ---------------------------- | --------------------------------- |
| name                 | 字段名                             | `string`                     | -                                 |
| label                | 字段标签                           | `string`                     | -                                 |
| field                | 字段组件                           | `ComponentType`              | -                                 |
| block                | 是否块级                           | `boolean`                    | `false`                           |
| rule                 | 校验规则字符串                     | `string`                     | -                                 |
| addText              | 添加文案；可为 `(label) => string` | `string \| function`         | 添加                              |
| removeText           | 删除文案；可为函数；传 `null` 隐藏 | `string \| function \| null` | -                                 |
| addIcon / removeIcon | 图标                               | `ReactNode`                  | `PlusOutlined` / `DeleteOutlined` |
| empty                | 空状态                             | `ReactNode`                  | `Empty`                           |
| className            | 样式类名                           | `string`                     | -                                 |

#### 国际化

内置文案键（`zh-CN` / `en-US`）：

| 键名                  | 中文                       | 英文                                        |
| --------------------- | -------------------------- | ------------------------------------------- |
| submit                | 提交                       | Submit                                      |
| cancel                | 取消                       | Cancel                                      |
| complete              | 完成                       | Complete                                    |
| prev                  | 上一步                     | Previous                                    |
| next                  | 下一步                     | Next                                        |
| addText               | 添加                       | Add                                         |
| deleteText            | 删除                       | Delete                                      |
| editText              | 编辑                       | Edit                                        |
| saveText              | 保存                       | Save                                        |
| editableListEditing   | 请先保存或取消正在编辑的项 | Please save or cancel the item being edited |
| editableListMinLength | 至少需要 {count} 项        | At least {count} item(s) required           |
| untitledStep          | 第{index}步                | Step {index}                                |

可通过 `withLocale` 或 `@kne/react-intl` 的 `useIntl` 覆盖。

<!--END_SECTION:DOC_MD-->
