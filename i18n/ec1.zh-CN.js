// 店铺集成与订单 (171–177) — 简体中文
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root['zh-CN'] = root['zh-CN'] || {};
  d.ec1 = {
    shell: { portal:'电商 · 订单', account:'TR3SLOG · 履约管理', signout:'退出登录', searchPh:'搜索订单、店铺、SKU或客户',
      demo:'示意数据', section:{integrations:'店铺与同步',orders:'订单'},
      roleT:'当前角色', stateT:'视图状态',
      states:{data:'数据',loading:'加载中',empty:'无数据',error:'错误',offline:'离线'},
      roles:{ecmgr:'电商经理',fmgr:'履约经理',selleradm:'卖家管理员',selleruser:'卖家用户',invctl:'库存管理员',picker:'拣货员',packer:'打包员',returns:'退货专员',finance:'财务',support:'客户支持',opsadm:'运营管理员',sysadmin:'系统管理员'} },
    nav: { ecdash:'履约概览', stores:'店铺集成', cfg:'集成配置', sync:'订单同步', inbox:'统一订单收件箱', order:'订单详情', validate:'订单校验' },
    common: { export:'导出', pdf:'PDF', excel:'Excel', csv:'CSV', filters:'筛选', search:'搜索', save:'保存', cancel:'取消', submit:'提交', approve:'批准', reject:'驳回', view:'查看', download:'下载', all:'全部', active:'启用', inactive:'停用',
      empty:'所选筛选条件下没有记录。', emptyHint:'请调整店铺、渠道或日期以查看结果。',
      errorT:'无法加载信息', errorHint:'服务未响应，请稍后重试。', retry:'重试',
      offlineT:'离线模式', offlineHint:'扫描与变更暂存本地，恢复联网后自动同步。',
      deniedT:'您无权访问此模块', deniedHint:'该模块仅限授权角色使用。请向运营管理员申请权限。',
      required:'请填写必填字段。', exported:'导出已生成并发送至您的邮箱。',
      auditT:'历史', auditNote:'订单与同步历史不可更改。',
      restricted:'仅限授权角色' },
    ecdash: {
      title:'电商与履约概览', sub:'按店铺、卖家与仓库查看订单流转。',
      stats:[{k:'今日新订单',v:'——',d:'示意'},{k:'待处理',v:'——',d:'示意'},{k:'备货中',v:'——',d:'示意'},{k:'可发运',v:'——',d:'示意'},{k:'已发运',v:'——',d:'示意'},{k:'有异常',v:'——',d:'需处理'}],
      filters:['全部店铺','Shopify','WooCommerce','自定义API','迈阿密枢纽','今天','本周'],
      stores:{t:'按店铺的表现',exp:true,cols:['店铺','渠道','卖家','订单','备货中','已发运','已退货','平均履约时长','状态'],rows:[
        {c:['Caribe Store','Shopify','Distribuidora Caribe','——','——','——','——','—— 小时'],st:'ok',pill:'已连接'},
        {c:['Miami Retail','WooCommerce','Retail Miami LLC','——','——','——','——','—— 小时'],st:'ok',pill:'已连接'},
        {c:['RD Import','自定义API','Importadora RD','——','——','——','——','—— 小时'],st:'warn',pill:'同步错误'},
        {c:['Santiago Textil','自定义API','Textiles Santiago','——','——','——','——','—— 小时'],st:'ok',pill:'已连接'}]},
      inv:{t:'库存告警',cols:['SKU','卖家','可用','已预留','补货点','告警'],rows:[
        {c:['SKU-2201','Retail Miami LLC','——','——','——'],st:'warn',pill:'库存偏低'},
        {c:['SKU-4102','Distribuidora Caribe','0','——','——'],st:'bad',pill:'缺货'},
        {c:['SKU-3310','Importadora RD','——','——','——'],st:'warn',pill:'临近到期'},
        {c:['SKU-5008','Distribuidora Caribe','——','——','——'],st:'info',pill:'扣留'}]},
      note:'在各店铺集成获批并开始同步前，数字均为示意值。'
    },
    stores: {
      title:'店铺集成中心', sub:'仅已实现且可用的集成会显示为已连接。',
      filters:['全部','已连接','有错误','未实现'],
      list:{t:'集成',exp:true,cols:['平台','店铺','卖家','连接日期','最近同步','错误','已导入订单','已同步商品','已同步库存','状态'],rows:[
        {c:['Shopify','Caribe Store','Distribuidora Caribe','2026-03-12','2026-07-27 09:40','0','——','——','——'],st:'ok',pill:'已连接'},
        {c:['WooCommerce','Miami Retail','Retail Miami LLC','2026-04-02','2026-07-27 09:38','0','——','——','——'],st:'ok',pill:'已连接'},
        {c:['自定义API','RD Import','Importadora RD','2026-05-20','2026-07-27 08:10','3','——','——','——'],st:'warn',pill:'同步错误'},
        {c:['Amazon','—','—','—','—','—','—','—','—'],st:'neutral',pill:'未实现'},
        {c:['eBay','—','—','—','—','—','—','—','—'],st:'neutral',pill:'未实现'},
        {c:['Etsy','—','—','—','—','—','—','—','—'],st:'neutral',pill:'未实现'},
        {c:['Walmart Marketplace','—','—','—','—','—','—','—','—'],st:'neutral',pill:'未实现'}]},
      panels:[{t:'状态含义',items:[{k:'已连接',v:'凭据有效且正在同步'},{k:'同步错误',v:'已连接但存在失败操作'},{k:'未实现',v:'尚无可用集成'},{k:'断开连接',v:'停止导入 · 保留历史'}]}],
      note:'Amazon、eBay、Etsy 与 Walmart 显示为未实现：在集成真正可用前绝不显示为启用。'
    },
    cfg: {
      title:'集成配置 · Caribe Store', sub:'按店铺配置凭据、指定仓库与导入规则。',
      form:{t:'连接',fields:[{l:'店铺名称',ph:'Caribe Store',span:1},{l:'平台',ph:'Shopify',span:1},{l:'网址或域名',ph:'store.example.com',span:2},{l:'API凭据',ph:'加密存储 · 不再显示',span:2},{l:'环境',ph:'生产或沙箱',span:1},{l:'币种',ph:'USD',span:1},{l:'语言',ph:'西班牙语',span:1},{l:'指定仓库',ph:'迈阿密枢纽',span:1}],submit:'保存并测试连接',ok:'配置已保存，并在所配置环境执行了连接测试。'},
      toggles:{t:'导入规则',items:[
        {k:'仅导入已付款订单',on:true},{k:'导入待付款订单',on:false},
        {k:'导入取消',on:true},{k:'导入退货',on:true},
        {k:'向店铺回传库存',on:true},{k:'同步发运状态与运单号',on:true},
        {k:'自动履约未知SKU',on:false}]},
      panels:[{t:'状态映射',items:[{k:'店铺 · 已付款',v:'TR3SLOG · 已校验'},{k:'店铺 · 已履约',v:'TR3SLOG · 已发运'},{k:'店铺 · 已取消',v:'TR3SLOG · 已取消'},{k:'店铺 · 已退款',v:'TR3SLOG · 已退款'},{k:'未映射',v:'转人工复核'}]},
        {t:'税费与运费',items:[{k:'税费',v:'取自店铺'},{k:'运费',v:'取自店铺'},{k:'履约方式',v:'仓库拣货打包'},{k:'连接测试',v:'最近 2026-07-27 09:40'}]}],
      note:'凭据加密存储，保存后不再显示。'
    },
    sync: {
      title:'订单同步', sub:'自动、定时与Webhook同步，含防重与重试。',
      stats:[{k:'今日同步',v:'——',d:'示意'},{k:'已拦截重复',v:'——',d:'示意'},{k:'有错误',v:'——',d:'需复核'},{k:'待人工复核',v:'——',d:'示意'}],
      filters:['全部','待处理','同步中','已导入','重复','有错误','需复核'],
      list:{t:'同步日志',exp:true,cols:['执行','店铺','方式','开始','读取订单','已导入','重复','错误','重试','状态'],rows:[
        {c:['SYN-8812','Caribe Store','Webhook','09:40','——','——','——','0','0'],st:'ok',pill:'已导入'},
        {c:['SYN-8810','Miami Retail','定时','09:30','——','——','——','0','0'],st:'ok',pill:'已导入'},
        {c:['SYN-8807','RD Import','手动','08:10','——','——','——','3','2'],st:'bad',pill:'有错误'},
        {c:['SYN-8802','Caribe Store','Webhook','07:55','——','——','1','0','0'],st:'warn',pill:'已拦截重复'}]},
      panels:[{t:'防重机制',items:[{k:'唯一键',v:'店铺 + 外部订单号'},{k:'重复Webhook',v:'忽略并记录'},{k:'手动重导',v:'已存在则阻止'},{k:'结果',v:'每个外部订单仅一条'}]},
        {t:'错误与重试',items:[{k:'重试',v:'3次，间隔递增'},{k:'持续失败',v:'转人工复核'},{k:'未知SKU',v:'订单扣留'},{k:'通知',v:'电商经理'}]}],
      steps:{t:'同步流程',items:['待处理','同步中','已导入','已校验','可履约'],action:'执行同步',ok:'同步已执行并记入历史。'},
      note:'同步失败绝不会创建残缺订单：订单要么完整导入，要么转入复核。'
    },
    inbox: {
      title:'统一订单收件箱', sub:'所有渠道汇入一个队列，数据按卖家隔离。',
      stats:[{k:'队列订单',v:'——',d:'示意'},{k:'待校验',v:'——',d:'示意'},{k:'高优先级',v:'——',d:'示意'},{k:'有异常',v:'——',d:'需处理'}],
      filters:['全部渠道','Shopify','WooCommerce','自定义API','待校验','备货中','已发运','有异常'],
      list:{t:'订单',exp:true,cols:['订单','渠道','店铺','卖家','客户','日期','金额','币种','支付','履约','发运','仓库','优先级','异常','状态'],rows:[
        {c:['EC-10421','Shopify','Caribe Store','Distribuidora Caribe','M. Batista','2026-07-27','$ ——','USD','已付款','备货中','—','迈阿密枢纽','高','—'],st:'info',pill:'备货中'},
        {c:['EC-10418','WooCommerce','Miami Retail','Retail Miami LLC','J. Medina','2026-07-27','$ ——','USD','已付款','就绪','已打印面单','迈阿密枢纽','普通','—'],st:'ok',pill:'可发运'},
        {c:['EC-10415','自定义API','RD Import','Importadora RD','L. Ortega','2026-07-26','$ ——','USD','待付款','扣留','—','圣多明各','普通','支付'],st:'warn',pill:'扣留'},
        {c:['EC-10410','Shopify','Caribe Store','Distribuidora Caribe','R. Salas','2026-07-26','$ ——','USD','已付款','已发运','运输中','迈阿密枢纽','普通','—'],st:'ok',pill:'已发运'},
        {c:['EC-10402','WooCommerce','Miami Retail','Retail Miami LLC','P. Almonte','2026-07-25','$ ——','USD','已退款','已取消','—','迈阿密枢纽','低','已取消'],st:'neutral',pill:'已取消'}]},
      note:'卖家用户仅能看到自己店铺的订单；仓库仅看到分派至本场地的订单。'
    },
    order: {
      title:'订单 EC-10421 · Caribe Store', sub:'客户、商品、金额与完整事件历史。',
      panels:[{t:'客户与地址',items:[{k:'客户',v:'M. Batista'},{k:'联系方式',v:'已登记'},{k:'账单地址',v:'圣多明各'},{k:'收货地址',v:'圣多明各'},{k:'配送方式',v:'标准 · 2–3天'}]},
        {t:'金额',items:[{k:'小计',v:'$ ——'},{k:'折扣',v:'$ ——'},{k:'税费',v:'$ ——'},{k:'运费',v:'$ ——'},{k:'合计',v:'$ ——'},{k:'支付状态',v:'已付款'}]},
        {t:'状态',items:[{k:'履约',v:'备货中'},{k:'仓库',v:'迈阿密枢纽'},{k:'发运',v:'待出面单'},{k:'SLA',v:'16:00前发运'},{k:'优先级',v:'高'}]}],
      items:{t:'商品',exp:true,cols:['SKU','商品','规格','数量','单价','折扣','税费','行合计','可用性'],rows:[
        {c:['SKU-2201','棉布卷','蓝色 · 10米','——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'可用'},
        {c:['SKU-4102','铝制配件','—','——','$ ——','$ ——','$ ——','$ ——'],st:'bad',pill:'缺货'},
        {c:['SKU-1190','宣传物料','10件装','——','$ ——','$ ——','$ ——','$ ——'],st:'ok',pill:'可用'}]},
      timeline:{t:'订单历史',items:[
        {t:'收到订单',d:'2026-07-27 07:12 · Shopify Webhook'},
        {t:'支付确认',d:'2026-07-27 07:12 · 店铺'},
        {t:'已校验',d:'2026-07-27 07:15 · 自动规则'},
        {t:'库存已预留',d:'2026-07-27 07:16 · 3行中的2行'},
        {t:'创建缺货待发',d:'2026-07-27 07:16 · SKU-4102'},
        {t:'已分派拣货',d:'2026-07-27 08:40 · L. Rosario'}]},
      form:{t:'内部备注',fields:[{l:'备注',ph:'仅履约团队可见',span:2}],submit:'保存备注',ok:'内部备注已保存至订单历史。'},
      note:'单据、发票与面单附于订单，并保留在其不可更改的历史中。'
    },
    validate: {
      title:'订单校验', sub:'自动校验并给出明确结果，每次扣留都附原因。',
      filters:['全部','已通过','需复核','已扣留','已拒绝','待补充信息'],
      list:{t:'校验结果',exp:true,cols:['订单','店铺','地址','可用性','支付','SKU','限制','国家','配送方式','结果'],rows:[
        {c:['EC-10421','Caribe Store','有效','部分','已付款','已知','—','允许','可用'],st:'warn',pill:'需复核'},
        {c:['EC-10418','Miami Retail','有效','完整','已付款','已知','—','允许','可用'],st:'ok',pill:'已通过'},
        {c:['EC-10415','RD Import','有效','完整','待付款','已知','—','允许','可用'],st:'warn',pill:'扣留 · 支付'},
        {c:['EC-10409','Caribe Store','不完整','完整','已付款','已知','—','允许','可用'],st:'warn',pill:'待补充信息'},
        {c:['EC-10405','RD Import','有效','完整','已付款','未知','受限物品','允许','可用'],st:'bad',pill:'已拒绝'}]},
      toggles:{t:'自动校验项',items:[
        {k:'校验收货地址',on:true},{k:'要求支付已确认',on:true},
        {k:'检查库存可用性',on:true},{k:'拦截未知SKU',on:true},
        {k:'按国家检查商品限制',on:true},{k:'高价值订单自动通过',on:false}]},
      panels:[{t:'结果影响',items:[{k:'已通过',v:'预留库存并进入队列'},{k:'需复核',v:'等待人工决定'},{k:'已扣留',v:'放行前不预留'},{k:'已拒绝',v:'向店铺回传原因'},{k:'待补充信息',v:'联系客户'}]}],
      note:'校验只标记风险与不一致以供复核；绝不指控客户欺诈。'
    }
  };
})();
