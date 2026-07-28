// GPS 架构：决策、数据与恢复（321–330）— 简体中文
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root['zh-CN'] = root['zh-CN'] || {};
  d.ar3 = {
    shell: { portal:'架构 · 数据与恢复', account:'TR3SLOG · 技术平台', signout:'退出登录', searchPh:'搜索表、字段、队列或关联 ID',
      demo:'参考数值', section:{dec:'决策与计算',data:'数据模型',res:'韧性'},
      roleT:'当前角色', stateT:'视图状态',
      states:{data:'数据',loading:'加载中',empty:'空',error:'错误',offline:'离线'},
      roles:{sysadmin:'系统管理员',arch:'平台架构师',devops:'DevOps 与 SRE',secadm:'安全管理员',backend:'后端工程师',mobile:'移动端工程师',datadm:'数据管理员',qa:'质量工程师',privadm:'隐私管理员',ops:'运营经理'} },
    nav: { decision:'架构决策', eta:'预计到达服务', recalc:'路线重算', db:'运营数据库', posmodel:'位置数据模型', storage:'分层存储', routemodel:'路线与站点模型', idempotency:'幂等控制', dlq:'失败事件队列', recovery:'故障恢复' },
    common: { export:'导出', filters:'筛选', search:'搜索', save:'保存', cancel:'取消', view:'查看', download:'下载', all:'全部', active:'启用', inactive:'停用', copy:'复制',
      empty:'所选条件下没有记录。', emptyHint:'请调整筛选条件或日期范围。',
      errorT:'无法加载数据', errorHint:'服务未响应。内部代码 SRV-503。', retry:'重试',
      offlineT:'离线', offlineHint:'显示缓存数据；操作将进入队列。',
      deniedT:'该视图仅限技术管理员访问', deniedHint:'数据模型会暴露结构、字段与队列，仅授权的技术角色可以查看。',
      required:'请填写必填字段。', exported:'导出已生成。', copied:'内容已复制。',
      restricted:'受限技术视图' },

    decision: {
      title:'架构决策', sub:'各项能力分别由哪个服务承担，并记录理由。位置只有一个主数据源。',
      list:{t:'现行决策',exp:true,cols:['能力','决策','曾考虑的替代方案','理由','复审'],rows:[
        {c:['位置来源','Amazon Location Service Tracker','在数据库中自建模型','内置过滤、历史与围栏判定','每分钟位置数超过 —— 时'],st:'ok',pill:'现行'},
        {c:['地理围栏','Amazon Location Geofences 配 EventBridge','在接入层自行计算','托管判定且事件投递有保障','每年'],st:'ok',pill:'现行'},
        {c:['数据接入','API Gateway 配 Lambda','起步即用 ECS 或 Fargate','量级波动期间按使用付费','持续达到每秒 —— 请求时'],st:'ok',pill:'现行'},
        {c:['实时','AWS AppSync Events','平台自管的 WebSocket','无需自行管理连接与扩缩容','每年'],st:'ok',pill:'现行'},
        {c:['当前位置与事件','DynamoDB','仅使用 PostgreSQL','读取快、写入频繁','每年'],st:'ok',pill:'现行'},
        {c:['关系数据与计费','Aurora PostgreSQL','仅使用 DynamoDB','关系查询与报表','每年'],st:'ok',pill:'现行'},
        {c:['归档与历史','Amazon S3','全部留在数据库','留存成本与导出需求','每年'],st:'ok',pill:'现行'},
        {c:['可视化','Google Maps JavaScript','Amazon Location 地图','视觉可控且团队熟悉','每次加载成本变化时'],st:'ok',pill:'现行'},
        {c:['托管车队跟踪','Google Fleet Engine','—','仅在规模与预算允许时','后续阶段'],st:'neutral',pill:'未实现'},
        {c:['可观测性','CloudWatch 与 CloudTrail','外部工具','与所用服务直接集成','每年'],st:'ok',pill:'现行'}]},
      panels:[{t:'不可让步的规则',items:[{k:'位置主数据源',v:'有且仅有 Amazon Location'},{k:'Google Maps',v:'仅负责呈现，绝不作为数据来源'},{k:'Fleet Engine',v:'未来可选集成'},{k:'并行的两套车队模型',v:'不允许'},{k:'对账',v:'若将来两套系统共存则必须进行'}]},
        {t:'何时复审某项决策',items:[{k:'持续量级',v:'超过所声明的阈值'},{k:'单位成本',v:'超过预算的 —— %'},{k:'服务上限',v:'无法提升的配额'},{k:'新需求',v:'现有方案无法覆盖'},{k:'每次复审',v:'记录日期与负责人'}]}],
      note:'每项决策都记录了替代方案与复审条件。这样未来的变更是对照原始论证来讨论，而不是凭记忆。'
    },
    eta: {
      title:'预计到达服务', sub:'预计到达是一个估算值，带有计算时间、来源与置信度，绝不作为承诺呈现。',
      list:{t:'计算内容',exp:false,cols:['计算项','输入','频率','置信度'],rows:[
        {c:['到下一站的预计到达','位置、路线、路况与停留时长','每条被接受的位置','数据较新时为高'],st:'ok',pill:'启用'},
        {c:['到终点的预计到达','完整站点序列','序列变化时','中'],st:'warn',pill:'启用'},
        {c:['剩余距离','路线与位置','每条被接受的位置','高'],st:'ok',pill:'启用'},
        {c:['停留时长','位置历史','持续','高'],st:'ok',pill:'启用'},
        {c:['路况影响','服务商路况图层','每 —— 分钟','中'],st:'warn',pill:'启用'},
        {c:['绕行','与计划路线比较','每条被接受的位置','高'],st:'ok',pill:'启用'},
        {c:['派送时段','运单承诺','分配时','合同数据'],st:'ok',pill:'启用'}]},
      panels:[{t:'每次计算保存的内容',items:[{k:'计算得到的预计到达',v:'预计到达时间'},{k:'计算时间',v:'何时得出'},{k:'来源',v:'所用服务与数据'},{k:'计算版本',v:'便于版本间比较'},{k:'与上次的差异',v:'变化的分钟数'},{k:'置信度',v:'高、中或低'}]},
        {t:'何时标注预计到达不可靠',items:[{k:'无信号',v:'立即标注'},{k:'精度较低',v:'附带误差范围显示'},{k:'车辆无故停驶',v:'标注'},{k:'路线受阻',v:'标注并通知'},{k:'缺少路况数据',v:'说明来源已缩减'}]}],
      note:'每个预计到达都保存其计算时间与与上次的差值。否则客户只会看到时间在变，却无法得知何时更新、为何变化。'
    },
    recalc: {
      title:'路线重算', sub:'只在确有变化时重算，而不是每条位置都重算。无必要的重算既花钱也让司机困惑。',
      list:{t:'触发条件',exp:false,cols:['触发条件','阈值','是否重算','通知对象'],rows:[
        {c:['偏离轨迹','超过 —— 米并持续 —— 秒','是','司机与调度员'],st:'warn',pill:'自动'},
        {c:['路况','影响变化超过 —— 分钟','是','仅预计到达'],st:'ok',pill:'自动'},
        {c:['站点取消','任意','是','司机'],st:'ok',pill:'自动'},
        {c:['新增站点','任意','是','司机'],st:'ok',pill:'需确认'},
        {c:['车辆停驶','无登记原因超过 —— 分钟','不重算，改为告警','调度员'],st:'warn',pill:'告警'},
        {c:['路线受阻','司机或服务商上报','是','司机与调度员'],st:'bad',pill:'自动'},
        {c:['事件','按严重度','若影响路径则重算','调度员'],st:'warn',pill:'自动'},
        {c:['优先级变更','调度决定','是','司机'],st:'ok',pill:'需确认'}]},
      panels:[{t:'重算限制',items:[{k:'两次重算最小间隔',v:'—— 秒'},{k:'单路线每日上限',v:'—— 次'},{k:'视觉变化',v:'仅在路线出现可感知变化时更新'},{k:'车辆行驶中',v:'仅显示提示，不强制操作'},{k:'成本',v:'按路线记录以监控消耗'}]},
        {t:'不会触发重算的情形',items:[{k:'每条收到的位置',v:'否'},{k:'停车抖动',v:'否'},{k:'精度较低',v:'否'},{k:'预计到达变化不足 —— 分钟',v:'否'},{k:'地图视图刷新',v:'否'}]}],
      note:'重算上限同样是对司机的保护：每隔几秒就重绘的路线不再是指引，而成了干扰。'
    },
    db: {
      title:'运营数据库', sub:'每类数据都放在其访问模式最合适的位置，并以组织键作为必备列。',
      list:{t:'数据分布',exp:true,cols:['数据集','引擎','访问模式','隔离方式','留存'],rows:[
        {c:['组织与客户','Aurora PostgreSQL','关系型','组织键','合同存续期间'],st:'ok',pill:'已定义'},
        {c:['司机与车辆','Aurora PostgreSQL','关系型','组织键','合同期加法定留存'],st:'ok',pill:'已定义'},
        {c:['设备','Aurora PostgreSQL','关系型并含历史','组织键','—— 年'],st:'ok',pill:'已定义'},
        {c:['路线与站点','Aurora PostgreSQL','关系型与报表','组织键','—— 年'],st:'ok',pill:'已定义'},
        {c:['运单','Aurora PostgreSQL','关系型与计费','组织键','—— 年'],st:'ok',pill:'已定义'},
        {c:['跟踪会话','DynamoDB','按键读写','按组织分区','—— 天'],st:'ok',pill:'已定义'},
        {c:['当前位置','DynamoDB','持续写入、即时读取','按组织分区','被覆盖'],st:'ok',pill:'已定义'},
        {c:['规范化位置','DynamoDB 并归档至 S3','批量写入、按区间读取','按组织分区','—— 天后归档'],st:'ok',pill:'已定义'},
        {c:['围栏事件','DynamoDB','每事件一次写入','按组织分区','—— 天'],st:'ok',pill:'已定义'},
        {c:['地理围栏','Amazon Location 与 PostgreSQL','定义与查询','按环境的集合','启用期间'],st:'ok',pill:'已定义'},
        {c:['权限与访问','Aurora PostgreSQL','关系型与审计','组织键','—— 年'],st:'ok',pill:'已定义'},
        {c:['事件工单','Aurora PostgreSQL','关系型','组织键','—— 年'],st:'ok',pill:'已定义'},
        {c:['导出与归档','Amazon S3','一次写入、受限读取','按组织前缀','按留存策略'],st:'ok',pill:'已定义'}]},
      note:'任何运营查询都不会缺少组织键。隔离并不依赖代码记得加过滤条件，而是取决于键的结构。'
    },
    posmodel: {
      title:'GPS 位置数据模型', sub:'规范化位置的最少字段，含质量标记与删除日期。',
      code:{t:'记录结构',tag:'position',caption:'retention_until 在写入时计算；删除不依赖某个进程记住日期。',code:'position_id        uuid        内部标识\norganization_id    uuid        隔离键与分区键\ndevice_id          uuid        上报该位置的设备\ndriver_id          uuid        当班司机\nvehicle_id         uuid        指派车辆\nroute_id           uuid        在途路线\nshipment_id        uuid        相关运单（如适用）\nlatitude           decimal     度\nlongitude          decimal     度\naccuracy_meters    decimal     上报精度\nspeed_mps          decimal     速度（米/秒）\nheading_degrees    smallint    0 至 360\nrecorded_at        timestamp   设备上的采集时间\nreceived_at        timestamp   服务端接收时间\nsequence_number    bigint      按设备排序\nsource             enum        realtime | batch | recovered\nquality_status     enum        accepted | low_accuracy | implausible_speed | jitter_filtered\ntracker_status     enum        stored | filtered | failed | pending\nretention_until    date        计算得出的删除日期\ncreated_at         timestamp   记录写入时间'},
      list:{t:'约束',exp:false,cols:['字段','约束','原因'],rows:[
        {c:['organization_id','所有查询必需','数据隔离'],st:'ok',pill:'必需'},
        {c:['device_id 与 sequence_number','唯一','防止位置重复'],st:'ok',pill:'唯一'},
        {c:['recorded_at','不得为未来','轨迹完整性'],st:'ok',pill:'已校验'},
        {c:['latitude 与 longitude','有效范围','剔除不可能坐标'],st:'ok',pill:'已校验'},
        {c:['quality_status','非空','每条位置都带标记'],st:'ok',pill:'必需'},
        {c:['retention_until','写入时计算','删除不依赖进程记忆'],st:'ok',pill:'必需'},
        {c:['source','非空','区分实时与补传'],st:'ok',pill:'必需'}]},
      note:'recorded_at 与 received_at 的差异，正是批量补传的轨迹能被正确重建而不呈现虚假时间的原因。'
    },
    storage: {
      title:'分层存储', sub:'三层各有其用途：作业、排查与留存。',
      list:{t:'层级',exp:false,cols:['层级','内容','延迟','访问','时长'],rows:[
        {c:['当前位置','每辆车的最后位置','毫秒级','运营与调度','被覆盖'],st:'ok',pill:'热'},
        {c:['近期历史','作业期间的位置与事件','毫秒至秒级','运营、支持与排查','—— 天'],st:'ok',pill:'温'},
        {c:['归档历史','已结束轨迹与导出文件','分钟级','合规与分析，需审批','—— 个月'],st:'warn',pill:'冷'}]},
      panels:[{t:'各层的用途',items:[{k:'实时地图',v:'当前位置'},{k:'路线回放',v:'近期历史'},{k:'事件排查',v:'近期历史'},{k:'有争议的索赔',v:'近期与归档历史'},{k:'汇总分析',v:'归档历史'},{k:'审计',v:'访问日志，而非坐标'}]},
        {t:'层间流转规则',items:[{k:'热转温',v:'收到下一条位置时'},{k:'温转冷',v:'路线结束后 —— 天'},{k:'归档时',v:'不再需要时降低精度'},{k:'留存到期时',v:'按计划删除并出具证明'},{k:'法律保全',v:'在任何层级暂停删除'}]}],
      note:'访问归档历史受限并留痕。保存更久并不意味着任何人可以随时查阅。'
    },
    routemodel: {
      title:'路线与站点模型', sub:'路线是运营容器，位置、事件与凭证都挂在其下。',
      code:{t:'路线与站点结构',tag:'route · stop',caption:'站点序列带版本：重排不会覆盖此前的序列。',code:'route\n  route_id           uuid\n  organization_id    uuid\n  vehicle_id         uuid\n  driver_id          uuid\n  service_date       date\n  status             enum   draft | published | active | finished | cancelled\n  origin_id          uuid   枢纽或仓库\n  destination_id     uuid\n  planned_distance   decimal\n  planned_duration   integer\n  sequence_version   integer\n  geofence_ids       uuid[]\n  created_at         timestamp\n\nstop\n  stop_id            uuid\n  route_id           uuid\n  shipment_id        uuid\n  sequence           integer\n  type               enum   pickup | delivery | transfer | hub | warehouse\n  window_start       time\n  window_end         time\n  status             enum   pending | arrived | completed | failed | skipped\n  eta                timestamp\n  eta_confidence     enum   high | medium | low\n  arrival_event_id   uuid   提示到达的围栏事件\n  proof_id           uuid   确认关闭的凭证\n  updated_at         timestamp'},
      list:{t:'模型规则',exp:false,cols:['规则','行为','原因'],rows:[
        {c:['每车每班一条路线','发布时校验','避免位置归属含糊'],st:'ok',pill:'必需'},
        {c:['站点带序号','连续整数','运营顺序清晰'],st:'ok',pill:'必需'},
        {c:['重排站点','递增 sequence_version','保留此前顺序'],st:'ok',pill:'带版本'},
        {c:['关闭站点','需要凭证','围栏只作提示'],st:'bad',pill:'必需'},
        {c:['路线结束','停止跟踪','隐私规则'],st:'bad',pill:'必需'},
        {c:['路线取消','保留已记录的位置','可追溯'],st:'ok',pill:'已定义'},
        {c:['路线围栏','发布时固定','避免静默变更'],st:'ok',pill:'已定义'}]},
      note:'每个站点同时保存提示到达的围栏事件与最终关闭它的凭证。这是两个不同的事实，分别记录。'
    },
    idempotency: {
      title:'幂等控制', sub:'在分布式系统中重复处理是常态，但数据重复不是。',
      list:{t:'各类操作的保护',exp:false,cols:['操作','键','约束','重复时'],rows:[
        {c:['单条位置','device_id 与 sequence_number','唯一索引','返回重复，不写入'],st:'ok',pill:'已保护'},
        {c:['位置批次','批次 Idempotency-Key','已处理批次记录','返回原始结果'],st:'ok',pill:'已保护'},
        {c:['围栏事件','总线 eventId','已处理事件记录','忽略'],st:'ok',pill:'已保护'},
        {c:['状态变更','stop_id 与目标状态','唯一有效流转','不会重复应用'],st:'ok',pill:'已保护'},
        {c:['通知','通知键','发送记录','不再重发'],st:'ok',pill:'已保护'},
        {c:['实时发布','eventId','客户端去重','无可见影响'],st:'ok',pill:'已保护'},
        {c:['预计到达计算','route_id 与版本','覆盖同一记录','不产生重复'],st:'ok',pill:'已保护'},
        {c:['人工重处理','重处理标识','重处理记录','结果一致'],st:'ok',pill:'已保护'}]},
      panels:[{t:'处理记录',items:[{k:'保存内容',v:'键、结果与时间'},{k:'时长',v:'—— 天，足以覆盖重试'},{k:'查询时机',v:'写入之前，而非之后'},{k:'到期后',v:'唯一约束继续提供保护'},{k:'获授权的重处理',v:'须填写原因并接受审计'}]}],
      note:'若无幂等控制，司机一次重连就会重复其轨迹，里程报表也就无法再用于计费或排查。'
    },
    dlq: {
      title:'失败事件队列', sub:'处理失败的内容保持可见且可处置。没有任何失败被静默吞掉。',
      stats:[{k:'队列中的消息',v:'——',d:'需审查'},{k:'自动重试',v:'——',d:'近一小时'},{k:'今日已恢复',v:'——',d:'参考'},{k:'待人工处理',v:'——',d:'需处理'}],
      filters:['全部','数据接入','地理围栏','实时发布','通知','待人工处理'],
      list:{t:'失败消息',exp:true,cols:['消息','服务','错误','尝试次数','下次重试','日期','操作'],rows:[
        {c:['msg-0001','数据接入','追踪器超时','—— / ——','—— 分钟后','——:——'],st:'warn',pill:'重试中',act:'查看负载'},
        {c:['msg-0002','地理围栏','未找到围栏','—— / ——','—','——:——'],st:'bad',pill:'待人工处理',act:'审查'},
        {c:['msg-0003','实时发布','频道未授权','—— / ——','—','——:——'],st:'bad',pill:'待人工处理',act:'审查'},
        {c:['msg-0004','通知','收件人无效','—— / ——','—','——:——'],st:'warn',pill:'待人工处理',act:'修正'},
        {c:['msg-0005','数据接入','校验错误','—— / ——','—','——:——'],st:'neutral',pill:'已丢弃',act:'查看原因'},
        {c:['msg-0006','地理围栏','事件乱序','—— / ——','—— 分钟后','——:——'],st:'warn',pill:'重试中',act:'查看负载'}]},
      panels:[{t:'每条消息的字段',items:[{k:'事件与服务',v:'故障来源'},{k:'错误',v:'规范化描述与代码'},{k:'尝试次数',v:'已尝试与上限'},{k:'下次重试',v:'按递增间隔'},{k:'受保护负载',v:'加密并降低坐标精度'},{k:'关联 ID',v:'关联完整链路'},{k:'状态',v:'重试中、待人工处理或已丢弃'},{k:'人工处理',v:'重处理、修正或附原因丢弃'}]}],
      note:'该队列中出现消息必然触发告警。无人查看的失败队列等同于丢数据，只是慢一些。'
    },
    recovery: {
      title:'故障恢复', sub:'每种故障都有既定策略、降级模式与恢复路径。',
      list:{t:'故障与策略',exp:true,cols:['故障','策略','降级模式','仍可使用','是否告警'],rows:[
        {c:['接口不可用','设备端按递增间隔重试','应用本地存储','GPS 采集','是'],st:'bad',pill:'已覆盖'},
        {c:['追踪器不可用','临时队列与熔断','不进行围栏判定','位置与地图','是'],st:'warn',pill:'已覆盖'},
        {c:['AppSync 不可用','客户端退回定时轮询','地图非实时','接口查询','是'],st:'warn',pill:'已覆盖'},
        {c:['数据库不可用','重试并进入失败队列','没有当前位置','接入进入队列','是'],st:'bad',pill:'已覆盖'},
        {c:['Google Maps 不可用','以列表视图替代','没有地图','列表与详情','是'],st:'warn',pill:'已覆盖'},
        {c:['围栏错误','重试并记录','到达仅凭确认','跟踪与路线','是'],st:'warn',pill:'已覆盖'},
        {c:['设备离线','本地存储并批量上传','最后位置标注为过期','司机作业','是'],st:'warn',pill:'已覆盖'},
        {c:['链路部分失败','对失败步骤做幂等重试','发布或指标延迟','位置得以保留','是'],st:'ok',pill:'已覆盖'},
        {c:['重复','唯一约束与幂等','无','全部','否'],st:'ok',pill:'已覆盖'},
        {c:['超时','按序号幂等重试','确认延迟','全部','是'],st:'warn',pill:'已覆盖'}]},
      panels:[{t:'可用机制',items:[{k:'按递增间隔重试',v:'加入随机抖动以避免峰值同步'},{k:'熔断',v:'切断对故障服务的调用'},{k:'临时队列',v:'恢复期间保留已接受内容'},{k:'失败队列',v:'最后手段，始终伴随告警'},{k:'降级模式',v:'功能更少，但绝不提供虚假数据'},{k:'幂等恢复',v:'重处理而不产生重复'}]},
        {t:'恢复之后',items:[{k:'处理顺序',v:'按采集时间，而非到达时间'},{k:'界面提示',v:'说明服务已恢复'},{k:'补传数据',v:'在地图上标注为补传'},{k:'事后复盘',v:'记录该事件'}]}],
      note:'降级模式始终会说明哪部分停止工作。我们宁愿提供功能更少但诚实的视图，也不要一个含虚构数据的完整视图。'
    }
  };
})();
