# 绕轮教室·提绳功效对照

绕轮教室的六个学习小组用砝码和滑轮套件做匀速提升实验。手算时常把滑轮个数当成承重段数、错读绳端行程、把提升动轮的功计入有用功。助教复核记录并将复测要求交给实验组长。

## 业务模块

1. 试验速览
2. 行程读数
3. 功耗拆解
4. 复测回单
5. 演算对照

核心数据包括 穿绳方案、行程与力读数、功耗明细。

## 浏览器计算

按竖直平行绳段和匀速提升模型，理想行程等于承重段数乘升高。输入功为平均拉力乘实测行程；负载与动轮重力分别乘升高得到两项增势能。若行程超差或输入不足，剔出汇总。总效率按合格几何数据的负载功之和除以输入功之和，低效组保留。仅供课堂数据复盘。

预置方案和演示资料由 `src/domain/` 提供。记录、演算快照和交接凭证存入当前站点的浏览器存储。每次演算保存完整输入、参数和结果。交接页可筛选演算后修改或删除的记录，已有签发记录可随结果导出 JSON。首次打开时装载样例，刷新时保留浏览器状态。

## 使用方式

```sh
docker compose up -d --build --wait
```

访问 http://localhost:18938。可在命令前添加 `FRONTEND_PORT=其他端口`。容器运行生产版静态页面，NGINX 对前端路由做回落。结束使用后执行 `docker compose down`。

本地开发使用 Node.js 22.23.4。执行 `npm ci` 和 `npm run dev`，生产构建执行 `npm run build`。

| 演示身份 | 录入记录 | 运行演算 | 签发 | 导出签发凭证 |
|---|---|---|---|---|
| 录入员 | 是 | 是 | 否 | 是 |
| 复核员 | 否 | 是 | 是 | 是 |
| 访客 | 否 | 否 | 否 | 否 |

这些身份用于离线演示流程和页面权限。同一浏览器站点上的人可通过页面切换身份，生产部署需要另行引入身份验证才能强制实施访问控制。

## 业务演练

1. 13:40 检查双段短程的 20 厘米升高记录。
2. 核对动轮与砝码重力单位为牛。
3. 用常规读尺误差比较不同穿绳法。
4. 检查三段偏移的行程偏差。
5. 切换精读方案，标出需重抄的数据。
6. 将复测回单发给各组长。

## 技术栈

Vue 3.5.47, Vue Router 5.6.1, Pinia 4.1.0, Element Plus 2.14.9, Vite 8.4.1, TypeScript 6.0.3, Node.js 22.23.4, Web Storage, NGINX, Docker Compose

## 目录结构

```text
src/                         浏览器端应用
  main.ts                    挂载 Vue、Pinia、路由和 Element Plus 组件
  Shell.vue                  全局导航与演示身份切换
  router.ts                  五个业务页面的路由与默认跳转
  store.ts                   Pinia 工作区状态与更新订阅
  library.ts                 Element Plus 按钮与状态标签封装
  library-components.d.ts    全局组件的模板类型声明
  domain/                    本项目的业务数据和计算
    records.ts               「行程读数」的录入字段与初始样例
    controls.ts              「功耗拆解」的参数与对比方案
    analysis.ts              由承重绳段和实测行程检验位移约束并从实测拉力分解功耗
  pages/                     路由页面
    Overview.vue             「试验速览」的示例图与当前进度
    Records.vue              「行程读数」的维护、检索和分组筛选
    Workbench.vue            「功耗拆解」的参数调整、选样与复核结果
    Handoff.vue              「复测回单」的历史、签发与凭证下载
    Compare.vue              「演算对照」对照两次演算的参数、输入、指标和发现
  components/                跨页面的界面组件
    InputAudit.vue           核对演算时的原始输入与当前记录的改动和删除
    FieldInput.vue           按字段类型显示数值、文本或选项输入
    MetricsStrip.vue         显示关键指标及读数口径
    PlotPanel.vue            把计算结果绘制成条形图或几何图
    RecordEditor.vue         编辑记录与确认删除
    RecordTable.vue          显示业务明细并进入编辑
    ResultPanel.vue          组织计算结论、指标、图表与逐项发现
    ScenarioPicker.vue       切换业务预设
    SectionHead.vue          统一页面标题与操作区
  core/                      共享数据模型与本地工作流
    types.ts                 录入记录、计算结果、快照和身份类型
    workspace.ts             项目信息、路由路径、角色权限与数字显示
    state.ts                 协调记录更新、演算与交接签发
    storage.ts               站点隔离存储、样例装载与读写保护
    validation.ts            字段范围、选项和输入转换规则
    records.ts               记录查找、分组与选样
    exports.ts               创建和下载交接 JSON
  styles/                    界面样式
    base.css                 配色、字体、表单元素与通用样式
    layout.css               导航、页面栅格和响应式布局
    results.css              指标、分析图和复核结果的样式
brief.json                   场景信息、页面标题、主题色与演示流程
index.html                   Vite 应用入口文档
package.json                 运行脚本与锁定的直接依赖
package-lock.json            npm ci 使用的完整依赖锁
vite.config.ts               Vue 插件及生产构建配置
tsconfig.json                TypeScript 和 Vue 模板类型检查配置
Dockerfile                   Node.js 构建与 NGINX 静态发布
compose.yaml                 前端服务、监听端口与健康检查
nginx.conf                   静态资源缓存、健康检查和前端路由回落
.env.example                 前端端口 FRONTEND_PORT 的配置样例
.dockerignore                排除依赖、日志和本地构建目录
.gitignore                   排除本地开发产物与环境文件
```
