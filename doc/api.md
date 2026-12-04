### FormInfo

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

### Form

基础表单容器，封装 `@kne/react-form-antd` 的 Form。

| 属性名    | 说明                                                                                                                                                            | 类型                     | 默认值  |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ------- |
| type      | 表单类型                                                                                                                                                        | `string`                 | `inner` |
| mobile    | 传 `false` 关闭本表单的移动端布局（如登录页）：不强制单列、不套纵向卡片样式、Steps/TableList 按桌面端处理；Select 弹层遮罩、16px 字号等字段级移动端优化不受影响 | `boolean`                | -       |
| className | 自定义样式类名                                                                                                                                                  | `string`                 | -       |
| children  | 子节点                                                                                                                                                          | `ReactNode`              | -       |
| onSubmit  | 提交回调                                                                                                                                                        | `(data, ...args) => any` | -       |

其余属性透传给底层 Form。

### FormModal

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

### FormSteps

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

### Steps（`FormSteps.Embed`）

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

### FormStepsModal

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

### List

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

### TableList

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

### EditableList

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

### MatrixScale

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

### MultiField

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

### 国际化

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
