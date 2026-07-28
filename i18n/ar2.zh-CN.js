// GPS 架构：地理围栏、事件与实时（311–320）— 简体中文
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root['zh-CN'] = root['zh-CN'] || {};
  d.ar2 = {
    shell: { portal:'架构 · 事件与实时', account:'TR3SLOG · 技术平台', signout:'退出登录', searchPh:'搜索围栏、频道、事件或关联 ID',
      demo:'参考数值', section:{geo:'围栏与事件',live:'实时',maps:'可视化'},
      roleT:'当前角色', stateT:'视图状态',
      states:{data:'数据',loading:'加载中',empty:'空',error:'错误',offline:'离线'},
      roles:{sysadmin:'系统管理员',arch:'平台架构师',devops:'DevOps 与 SRE',secadm:'安全管理员',backend:'后端工程师',mobile:'移动端工程师',datadm:'数据管理员',qa:'质量工程师',privadm:'隐私管理员',ops:'运营经理'} },
    nav: { geofences:'地理围栏管理', trackergeo:'追踪器与围栏关联', geoevents:'事件处理', geohistory:'事件历史', live:'实时更新服务', channels:'事件频道', wsconn:'WebSocket 连接', distribution:'位置分发', gmaps:'Google Maps JavaScript', fleetengine:'Google Fleet Engine' },
    common: { export:'导出', filters:'筛选', search:'搜索', save:'保存', cancel:'取消', view:'查看', download:'下载', all:'全部', active:'启用', inactive:'停用', copy:'复制',
      empty:'所选条件下没有记录。', emptyHint:'请调整筛选条件或日期范围。',
      errorT:'无法加载数据', errorHint:'服务未响应。内部代码 SRV-503。', retry:'重试',
      offlineT:'离线', offlineHint:'显示缓存数据；操作将进入队列。',
      deniedT:'该视图仅限技术管理员访问', deniedHint:'事件架构会暴露频道、设备与服务，仅授权的技术角色可以查看。',
      required:'请填写必填字段。', exported:'导出已生成。', copied:'内容已复制。',
      restricted:'受限技术视图' },

    geofences: {
      title:'地理围栏管理', sub:'围栏用于描述作业地点。进入或离开围栏产生的是事件，而不是“已完成派送”。',
      stats:[{k:'启用的围栏',v:'——',d:'生产'},{k:'围栏集合',v:'——',d:'按环境'},{k:'今日事件',v:'——',d:'参考'},{k:'无事件的围栏',v:'——',d:'需审查'}],
      filters:['全部','仓库','枢纽','取件','派送','限制区域'],
      list:{t:'已定义的围栏',exp:true,cols:['围栏','地点类型','几何','半径或顶点','集合','产生的事件'],rows:[
        {c:['geo-hub-miami-01','枢纽','多边形','—— 个顶点','geo-prod-miami','ENTER 与 EXIT'],st:'ok',pill:'启用'},
        {c:['geo-wh-miami-01','仓库','多边形','—— 个顶点','geo-prod-miami','ENTER 与 EXIT'],st:'ok',pill:'启用'},
        {c:['geo-pickup-zone-03','取件','圆形','—— 米','geo-prod-miami','ENTER'],st:'ok',pill:'启用'},
        {c:['geo-delivery-sector-11','派送','圆形','—— 米','geo-prod-miami','ENTER'],st:'ok',pill:'启用'},
        {c:['geo-restricted-port','限制区域','多重多边形','—— 个区域','geo-prod-miami','ENTER'],st:'warn',pill:'含告警'},
        {c:['geo-yard-north','车辆停放场','多边形','—— 个顶点','geo-prod-miami','ENTER 与 EXIT'],st:'ok',pill:'启用'},
        {c:['geo-service-area-mia','服务区域','多重多边形','—— 个区域','geo-prod-miami','EXIT'],st:'ok',pill:'启用'},
        {c:['geo-border-operational','运营边界','多边形','—— 个顶点','geo-prod-miami','EXIT'],st:'warn',pill:'含告警'}]},
      panels:[{t:'支持的几何类型',items:[{k:'圆形',v:'中心点与半径（米）'},{k:'多边形',v:'闭合顶点列表'},{k:'多重多边形',v:'一个围栏包含多个区域'},{k:'最低精度',v:'仅使用高于阈值的位置进行判定'},{k:'余量',v:'半径外扩 —— 米以避免反复触发'}]},
        {t:'围栏不能决定的事',items:[{k:'派送完成',v:'需要签收凭证'},{k:'取件完成',v:'需要司机确认'},{k:'SLA 达成',v:'依据已确认事件计算'},{k:'向客户计费',v:'绝不由围栏触发'},{k:'关闭路线',v:'需要明确操作'}]}],
      note:'围栏说明的是接近，而非履约完成。仅因进入某个半径就标记派送完成，会产生虚假数据和正当投诉。'
    },
    trackergeo: {
      title:'追踪器与围栏关联', sub:'追踪器使用同一环境下的围栏集合来判定所接收的位置。',
      list:{t:'关联关系',exp:true,cols:['追踪器','集合','环境','市场','适用设备','判定规则','关联起始'],rows:[
        {c:['tr3slog-prod-fleet','geo-prod-miami','生产','迈阿密','自有车队','所有高于精度阈值的位置','——-——-——'],st:'ok',pill:'启用'},
        {c:['tr3slog-prod-partners','geo-prod-miami','生产','迈阿密','合作方与承运商','仅枢纽与仓库围栏','——-——-——'],st:'ok',pill:'启用'},
        {c:['tr3slog-staging-fleet','geo-staging','预发布','测试','测试设备','全部','——-——-——'],st:'ok',pill:'启用'},
        {c:['tr3slog-dev-fleet','geo-dev','开发','合成','合成设备','全部','——-——-——'],st:'warn',pill:'仅测试'},
        {c:['tr3slog-prod-venezuela','—','生产','委内瑞拉','—','—','—'],st:'neutral',pill:'未创建'}]},
      panels:[{t:'关联规则',items:[{k:'一个追踪器一个集合',v:'避免判定含糊'},{k:'同一环境',v:'生产环境绝不判定测试围栏'},{k:'更换集合',v:'需审批并留痕'},{k:'按围栏类型限定范围',v:'合作方可见围栏更少'},{k:'历史',v:'每次关联与解除均保留'}]},
        {t:'解除关联时',items:[{k:'新事件',v:'停止产生'},{k:'历史事件',v:'连同上下文保留'},{k:'在途路线',v:'通知调度员'},{k:'原因',v:'必填'}]}],
      note:'在生产环境更换追踪器的围栏集合，会改变哪些到达能被识别。因此该变更须先获批准，并连同原因一并留痕。'
    },
    geoevents: {
      title:'地理事件处理', sub:'ENTER 与 EXIT 事件经事件总线到达，并转化为界限清晰的运营动作。',
      code:{t:'收到的事件',tag:'EventBridge · Amazon Location',caption:'事件在产生任何动作前会补充路线、站点与组织信息。',code:'{\n  "detail-type": "Location Geofence Event",\n  "source": "aws.geo",\n  "detail": {\n    "EventType": "ENTER",\n    "GeofenceId": "geo-hub-miami-01",\n    "DeviceId": "device-0001",\n    "SampleTime": "2026-07-27T14:30:00Z",\n    "Position": [-80.1918, 25.7617],\n    "Accuracy": { "Horizontal": 8.5 }\n  }\n}\n\n// 内部补充信息\n{\n  "eventId": "evt-0000",\n  "correlationId": "<uuid>",\n  "organizationId": "org-001",\n  "routeId": "route-0001",\n  "stopId": "stop-0004",\n  "driverId": "driver-0456",\n  "vehicleId": "vehicle-0789",\n  "action": "ARRIVAL_SUGGESTED",\n  "requiresConfirmation": true\n}'},
      list:{t:'各事件对应的动作',exp:false,cols:['事件','围栏','自动动作','是否需确认','通知对象'],rows:[
        {c:['ENTER','取件','提示已到达取件点','需要，由司机确认','调度员'],st:'warn',pill:'提示'},
        {c:['ENTER','派送','提示已到达派送点','需要，并附签收凭证','客户与调度员'],st:'warn',pill:'提示'},
        {c:['EXIT','枢纽','记录离开枢纽','否','调度员'],st:'ok',pill:'自动'},
        {c:['ENTER','仓库','记录到达仓库','否','仓库'],st:'ok',pill:'自动'},
        {c:['ENTER','限制区域','生成高严重度告警','否','调度员与安全'],st:'bad',pill:'告警'},
        {c:['EXIT','服务区域','生成覆盖范围告警','否','调度员'],st:'warn',pill:'告警'},
        {c:['EXIT','运营边界','生成告警并记录','否','运营'],st:'bad',pill:'告警'},
        {c:['ENTER','车辆停放场','提示可结束当日作业','需要，由主管确认','主管'],st:'warn',pill:'提示'},
        {c:['ENTER 或 EXIT','任意','更新预计到达并实时发布','否','已授权订阅者'],st:'ok',pill:'自动'}]},
      note:'任何自动动作都不会关闭站点。围栏只作提示，由人确认，从而使运营记录始终反映真实发生的情况。'
    },
    geohistory: {
      title:'地理事件历史', sub:'每个事件都连同完整上下文与关联 ID 一并记录。',
      filters:['全部','ENTER','EXIT','告警','待确认','近 24 小时'],
      list:{t:'已记录事件',exp:true,cols:['事件','类型','围栏','设备','路线','时间','精度','产生的动作','结果'],rows:[
        {c:['evt-0001','ENTER','geo-hub-miami-01','device-0001','route-0001','——:——','—— 米','已记录离开枢纽','已应用'],st:'ok',pill:'已处理'},
        {c:['evt-0002','ENTER','geo-delivery-sector-11','device-0001','route-0001','——:——','—— 米','提示到达','待签收凭证'],st:'warn',pill:'待处理'},
        {c:['evt-0003','ENTER','geo-restricted-port','device-0004','route-0117','——:——','—— 米','限制区域告警','已升级'],st:'bad',pill:'告警'},
        {c:['evt-0004','EXIT','geo-service-area-mia','device-0002','route-0114','——:——','—— 米','覆盖范围告警','已通知'],st:'warn',pill:'告警'},
        {c:['evt-0005','ENTER','geo-wh-miami-01','device-0003','route-0109','——:——','—— 米','到达仓库','已应用'],st:'ok',pill:'已处理'},
        {c:['evt-0006','ENTER','geo-pickup-zone-03','device-0002','route-0114','——:——','—— 米','提示到达','已确认'],st:'ok',pill:'已处理'},
        {c:['evt-0007','EXIT','geo-hub-miami-01','device-0005','—','——:——','—— 米','已丢弃：无在途路线','已丢弃'],st:'neutral',pill:'已丢弃'}]},
      panels:[{t:'记录字段',items:[{k:'事件与类型',v:'标识与 ENTER 或 EXIT'},{k:'设备、司机与车辆',v:'内部标识'},{k:'路线与围栏',v:'运营上下文'},{k:'时间',v:'采样时间与处理时间'},{k:'位置与精度',v:'按留存策略保存'},{k:'组织',v:'数据隔离'},{k:'产生的动作与结果',v:'该事件的处理方式'},{k:'关联 ID',v:'与来源位置的关联'}]}],
      note:'被丢弃的事件同样会记录。知道有一条无在途路线的 ENTER 到达，与记录有效事件同等重要。'
    },
    live: {
      title:'实时更新服务', sub:'由托管的 WebSocket 服务发布变更，平台无需自行管理连接。',
      list:{t:'发布的消息',exp:false,cols:['消息','内容','频率','频道'],rows:[
        {c:['当前位置','按权限提供的坐标、精度与时间','每条被接受的位置','车队、路线、车辆'],st:'ok',pill:'启用'},
        {c:['状态变化','车辆或站点状态','变化时','车队、路线'],st:'ok',pill:'启用'},
        {c:['预计到达','新的预计到达与置信度','重算时','路线、运单'],st:'ok',pill:'启用'},
        {c:['进入围栏','围栏与建议动作','每个事件','路线、管理端'],st:'ok',pill:'启用'},
        {c:['离开围栏','围栏及（如适用）告警','每个事件','路线、管理端'],st:'ok',pill:'启用'},
        {c:['GPS 信号弱','上报精度','跨过阈值时','车队、路线'],st:'warn',pill:'启用'},
        {c:['司机离线','最后信号时间','跨过阈值时','车队、管理端'],st:'warn',pill:'启用'},
        {c:['路线结束','结束与汇总','结束时','车队、路线、运单'],st:'ok',pill:'启用'},
        {c:['事件','类型与严重度','创建时','车队、管理端'],st:'bad',pill:'启用'}]},
      panels:[{t:'保证与限制',items:[{k:'投递',v:'至少一次；客户端按 eventId 去重'},{k:'顺序',v:'不保证；按序号与时间排序'},{k:'消息大小',v:'仅含必要内容，不附加敏感数据'},{k:'授权',v:'每次订阅按频道评估'},{k:'历史',v:'不重放；通过接口查询'},{k:'服务故障时',v:'客户端退回定时轮询'}]}],
      note:'实时消息只携带该频道有权查看的内容。面向客户的精度降级在发布前完成，而不是在浏览器里处理。'
    },
    channels: {
      title:'实时事件频道', sub:'每个范围一个频道，各自独立授权。任何人都不会订阅超出其权限的内容。',
      code:{t:'频道结构',tag:'AppSync Events',caption:'授权在订阅时评估，并在令牌续期时重新校验。',code:'/org/{organizationId}/fleet          → 运营与调度\n/org/{organizationId}/route/{routeId} → 调度与指派司机\n/org/{organizationId}/vehicle/{vehicleId} → 调度与主管\n/client/{clientId}/shipment/{shipmentId}  → 已授权客户\n/driver/{driverId}/route/{routeId}    → 仅该司机\n/admin/system/tracking               → 技术管理员\n\n// 授权规则\nfleet     : 在该组织具备车队权限的内部角色\nroute     : 该组织的调度员或指派司机\nvehicle   : 该车辆的调度员或主管\nshipment  : 运单所属客户，精度降级\ndriver    : 司机本人及其当前路线\nadmin     : 技术角色，不含客户坐标'},
      list:{t:'订阅矩阵',exp:false,cols:['频道','内部运营','调度员','司机','客户','技术管理员'],rows:[
        {c:['组织车队','是','是','否','否','仅指标'],st:'ok',pill:'已定义'},
        {c:['路线','是','是','仅本人','否','仅指标'],st:'ok',pill:'已定义'},
        {c:['车辆','是','是','仅所指派','否','仅指标'],st:'ok',pill:'已定义'},
        {c:['客户运单','是','是','否','仅自有','否'],st:'ok',pill:'已定义'},
        {c:['司机路线','是','是','仅本人','否','否'],st:'ok',pill:'已定义'},
        {c:['跟踪系统','否','否','否','否','是'],st:'ok',pill:'已定义'}]},
      note:'客户绝不能订阅组织频道，即使是与其相关的组织也不行。客户的频道是运单频道，精度降级且不含其他车辆。'
    },
    wsconn: {
      title:'WebSocket 连接管理', sub:'连接生命周期被显式管理，并可降级为定时轮询。',
      steps:{t:'生命周期',items:[
        {n:'1',t:'建立连接',d:'客户端使用短期会话令牌连接，并声明所需频道。'},
        {n:'2',t:'订阅',d:'每个频道单独授权；未授权的订阅会被拒绝，但不会断开连接。'},
        {n:'3',t:'心跳',d:'每 —— 秒一次心跳。—— 秒内无响应即视为连接丢失。'},
        {n:'4',t:'令牌过期',d:'客户端应在过期前续期；否则服务端会带原因关闭连接。'},
        {n:'5',t:'重连',d:'按递增间隔加随机抖动重试，最多 —— 次。'},
        {n:'6',t:'状态恢复',d:'重连后通过接口查询当前状态；错过的消息不会重放。'},
        {n:'7',t:'降级模式',d:'重试失败 —— 次后，客户端转为定时轮询并在界面提示。'},
        {n:'8',t:'关闭',d:'关闭视图时取消订阅并释放连接。'}]},
      list:{t:'连接指标',exp:false,cols:['指标','用途','告警'],rows:[
        {c:['活动连接数','容量与成本','超过 —— 个连接'],st:'ok',pill:'监控中'},
        {c:['单连接订阅数','识别请求过多的客户端','超过 —— 个频道'],st:'warn',pill:'监控中'},
        {c:['每分钟重连数','网络与服务健康度','每分钟超过 —— 次'],st:'warn',pill:'监控中'},
        {c:['被拒订阅','可能是越权访问尝试','出现重复即告警'],st:'bad',pill:'含提醒'},
        {c:['发布延迟','地图体验','超过 —— 毫秒'],st:'warn',pill:'监控中'},
        {c:['处于降级模式的客户端','问题影响范围','超过客户端的 —— %'],st:'warn',pill:'监控中'}]},
      note:'断连期间错过的消息不会重放：重连后查询当前状态。重放旧消息会把过期位置当作最新位置显示。'
    },
    distribution: {
      title:'位置分发', sub:'从设备上传到车辆在地图上移动的完整链路。',
      steps:{t:'八个步骤',items:[
        {n:'1',t:'接口接收位置',d:'API Gateway 完成认证、限流并附加关联 ID。'},
        {n:'2',t:'服务校验',d:'授权、路线、班次、质量与重复检查。'},
        {n:'3',t:'追踪器处理',d:'Amazon Location 应用过滤并判定关联的地理围栏。'},
        {n:'4',t:'数据库记录',d:'当前位置用于快速读取，历史记录用于回放。'},
        {n:'5',t:'AppSync 发布',d:'向每个已授权频道发布一条消息，精度按该频道权限提供。'},
        {n:'6',t:'地图更新车辆',d:'客户端在上一位置与新位置之间插值。'},
        {n:'7',t:'必要时重算预计到达',d:'仅当差异超过配置阈值时执行。'},
        {n:'8',t:'CloudWatch 记录',d:'各段延迟、结果与按组织的数据量。'}]},
      list:{t:'延迟预算',exp:false,cols:['环节','目标','可接受','告警'],rows:[
        {c:['设备至接口','—— 毫秒','—— 毫秒','超过 —— 毫秒'],st:'ok',pill:'已定义'},
        {c:['校验','—— 毫秒','—— 毫秒','超过 —— 毫秒'],st:'ok',pill:'已定义'},
        {c:['追踪器','—— 毫秒','—— 毫秒','超过 —— 毫秒'],st:'ok',pill:'已定义'},
        {c:['数据库','—— 毫秒','—— 毫秒','超过 —— 毫秒'],st:'ok',pill:'已定义'},
        {c:['实时发布','—— 毫秒','—— 毫秒','超过 —— 毫秒'],st:'ok',pill:'已定义'},
        {c:['设备至地图合计','—— 毫秒','—— 毫秒','超过 —— 毫秒'],st:'warn',pill:'监控中'}]},
      note:'地图显示的是采集时间，而不是到达时间。当延迟预算被突破时，界面会明确说明，而不是把数据当作瞬时值呈现。'
    },
    gmaps: {
      title:'Google Maps JavaScript 集成', sub:'Google Maps 负责呈现，Amazon Location 是位置来源。可视化层不决定数据。',
      list:{t:'库的用途',exp:false,cols:['功能','实现方式','数据来源'],rows:[
        {c:['底图','浅色模式下的 TR3SLOG 样式','Google Maps'],st:'ok',pill:'已定义'},
        {c:['车辆标记','自有标记，含状态与朝向','Amazon Location'],st:'ok',pill:'已定义'},
        {c:['路线','依据计划路线与已记录轨迹绘制','TR3SLOG 平台'],st:'ok',pill:'已定义'},
        {c:['站点','按类型与顺序的标记','TR3SLOG 平台'],st:'ok',pill:'已定义'},
        {c:['地理围栏','绘制多边形与圆形','Amazon Location'],st:'ok',pill:'已定义'},
        {c:['视野适配','适配路线或车队','客户端'],st:'ok',pill:'已定义'},
        {c:['标记聚合','自有聚合，含关键例外','客户端'],st:'ok',pill:'已定义'},
        {c:['路况','Google 可选图层','Google Maps'],st:'warn',pill:'可选'},
        {c:['地理编码','仅用于已授权地址','Google Maps'],st:'warn',pill:'受限'}]},
      panels:[{t:'密钥保护',items:[{k:'浏览器密钥',v:'按域名与接口限制'},{k:'服务端密钥',v:'存放于 Secrets Manager，绝不进入前端'},{k:'配额',v:'设置日上限，达到 —— % 告警'},{k:'允许的域名',v:'仅 TR3SLOG 域名'},{k:'轮换',v:'每 —— 天一次，出现任何可疑即轮换'},{k:'测试使用',v:'按环境使用独立密钥'}]},
        {t:'受监控的成本',items:[{k:'地图加载',v:'按会话与角色统计'},{k:'地理编码调用',v:'按已授权地址缓存'},{k:'路况图层',v:'默认关闭'},{k:'路径计算',v:'按重算策略加以限制'}]}],
      note:'具备服务端权限的密钥绝不会进入浏览器。公开密钥按域名与接口限制，其消耗由成本告警监控。'
    },
    fleetengine: {
      title:'Google Fleet Engine', sub:'计划在后续阶段接入的集成。目前尚未连接，平台各处均如此显示。',
      list:{t:'方案对比',exp:false,cols:['评估维度','Maps JavaScript 配 Amazon Location','Fleet Engine','当前决定'],rows:[
        {c:['位置来源','Amazon Location Tracker','Google 车队模型','Amazon Location'],st:'ok',pill:'已决定'},
        {c:['视觉控制','对标记与路线完全可控','受 Google 模型限制','Maps JavaScript'],st:'ok',pill:'已决定'},
        {c:['行程与任务模型','TR3SLOG 自有','由 Google 托管','自有'],st:'ok',pill:'已决定'},
        {c:['车队规模','适合当前车队','面向大型车队','规模增长后再评估'],st:'warn',pill:'待评估'},
        {c:['复杂计划任务','自行实现','服务已包含','暂用自有'],st:'warn',pill:'待评估'},
        {c:['初期复杂度','较低','较高','Maps JavaScript'],st:'ok',pill:'已决定'},
        {c:['成本','可预测','更高且按车辆计费','Maps JavaScript'],st:'ok',pill:'已决定'},
        {c:['集成状态','使用中','未连接','未实现'],st:'neutral',pill:'未实现'}]},
      panels:[{t:'重新评估的条件',items:[{k:'车队规模',v:'在途车辆超过 —— 辆'},{k:'任务复杂度',v:'自有模型无法覆盖的排程需求'},{k:'预算',v:'已批准按车辆计费的成本'},{k:'团队',v:'具备维护两套数据模型的能力'},{k:'待定决策',v:'架构与管理层批准'}]},
        {t:'硬性规则',items:[{k:'两个主数据源',v:'不允许'},{k:'Amazon Location',v:'唯一运营数据源'},{k:'Fleet Engine',v:'若将来接入，仅用于可视化'},{k:'迁移',v:'需要数据与对账方案'}]}],
      note:'在集成尚未落地之前，凡提及 Fleet Engine 的页面都会显示为未实现，绝不呈现为已具备的能力。'
    }
  };
})();
