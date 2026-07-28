// App (登录 · 客户门户 · 运营后台) — 简体中文
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root['zh-CN'] = root['zh-CN'] || {};
  d.app = {
    auth: {
      signinT:'登录 TR3SLOG', signinSub:'查看您的运单、报价与单据。',
      email:'电子邮箱', emailPh:'name@company.com', password:'密码', passwordPh:'••••••••',
      remember:'保持登录状态', forgot:'忘记密码？', signinBtn:'登录',
      noAccount:'第一次使用 TR3SLOG？', createLink:'创建账户',
      signupT:'创建账户', signupSub:'完成注册即可下单并跟踪每一次作业。',
      name:'姓名', namePh:'您的姓名', company:'公司（选填）', companyPh:'Comercial Bayamón LLC',
      phone:'电话', phonePh:'+1 787 000 0000', confirm:'确认密码',
      terms:'我接受服务条款与隐私政策', signupBtn:'创建账户',
      haveAccount:'已有账户？', signinLink:'登录',
      resetT:'重置密码', resetSub:'输入邮箱，我们将发送重置链接。',
      resetBtn:'发送重置链接', resetSent:'链接已发送，请查看邮箱并按提示操作。',
      newPass:'新密码', savePass:'保存新密码', back:'返回登录',
      errEmail:'请输入有效的电子邮箱。', errPass:'密码至少需要 8 个字符。',
      errMatch:'两次输入的密码不一致。', errTerms:'请先接受条款后继续。',
      errCreds:'邮箱或密码不正确。'
    },
    shell: { portal:'客户门户', admin:'运营后台', signout:'退出登录', viewSite:'查看网站', account:'账户', role:'企业客户 · BIZ-0241', client:'Comercial Bayamón LLC', operator:'运营 · 圣胡安枢纽', searchPh:'搜索运单号、客户或线路' },
    navC: { dashboard:'面板', shipments:'我的运单', create:'创建运单', payments:'付款与账单', addresses:'地址管理', support:'客户支持' },
    navA: { ops:'运营面板', dispatch:'运单与调度', drivers:'司机', incidents:'异常事件' },
    dash: {
      greeting:'下午好', title:'运营情况总览', newShipment:'新建运单', range:'最近 30 天',
      kpis:[{l:'在途运单',v:'14',n:'3 单运输中'},{l:'本月已送达',v:'248',n:'与上月对比'},{l:'准时率',v:'97.6%',n:'SLA 目标 95%'},{l:'待处理报价',v:'3',n:'等待您确认'}],
      activeT:'在途运单', seeAll:'查看全部',
      quickT:'快捷操作', quick:['新建运单','预约取件','查询运单','联系客服'],
      activityT:'最近动态',
      activity:[{t:'已送达 Daniela Cruz',m:'TR3S-4587-8744 · 12 分钟前'},{t:'司机已取件',m:'TR3S-4587-8790 · 38 分钟前'},{t:'新运单已创建',m:'TR3S-4587-8821 · 1 小时前'},{t:'账单 INV-1042 已支付',m:'$1,240.00 · 昨天'}],
      alertsT:'提醒',
      alerts:[{t:'报价待确认',d:'报价 QT-0091 将在 2 天后到期。'},{t:'地址待确认',d:'TR3S-4587-8702 缺少收件人电话。'}]
    },
    ship: {
      title:'我的运单', searchPh:'按运单号、城市或收件人搜索',
      filters:['全部','运输中','派送中','已送达','待处理'],
      cols:['运单号','线路','服务','状态','送达',''],
      empty:'没有符合条件的运单。请调整筛选或清空搜索。',
      view:'查看', results:'个运单'
    },
    detail: {
      title:'运单详情', back:'返回我的运单',
      addressesT:'地址', from:'寄件方', to:'收件方',
      fromVal:'Comercial Bayamón LLC\n1234 Logistics Way, 迈阿密, FL 33101',
      toVal:'Daniela Cruz\n圣胡安 Roosevelt 大道 1204 号, PR 00920',
      chargesT:'费用', charges:[{l:'运费',v:'$860.00'},{l:'集拼费',v:'$120.00'},{l:'单据费',v:'$45.00'}],
      total:'合计', totalVal:'$1,025.00',
      docsT:'单据', docs:['提单','商业发票','装箱单'], download:'下载',
      evidenceT:'交付凭证', timelineT:'完整时间线'
    },
    create: {
      title:'创建运单', steps:['寄件方','收件方','包裹','服务与取件','支付'],
      next:'继续', back:'返回', submit:'创建运单', success:'运单已创建，运单号 TR3S-4587-8830。',
      f:{name:'姓名',company:'公司',address:'地址',city:'城市',zip:'邮政编码',phone:'电话',email:'邮箱',pieces:'件数',weight:'重量',dims:'尺寸',contents:'内容',declared:'申报价值',service:'服务类型',date:'取件日期',window:'时间窗',notes:'备注',payment:'支付方式',card:'尾号 4242 的卡',invoiceMe:'记入账户账单'},
      review:'创建前请确认', summary:'摘要'
    },
    pay: {
      title:'付款与账单', pendingT:'待付款', paidT:'已完成付款',
      cols:['账单','运单','开具日期','金额','状态',''],
      payNow:'立即支付', receipt:'收据', invoice:'账单', totalDue:'应付合计', paidLabel:'已支付', pendingLabel:'待支付',
      empty:'该分区暂无账单。'
    },
    ops: {
      title:'运营面板', subtitle:'实时查看配送、异常与司机运力。',
      kpis:[{l:'在途配送',v:'62',n:'18 单派送中'},{l:'延误运单',v:'5',n:'需跟进'},{l:'未分配订单',v:'7',n:'等待司机'},{l:'在途司机',v:'12',n:'共 15 人可用'}],
      delayedT:'延误运单', unassignedT:'未分配订单', driversT:'司机', incidentsT:'待处理异常',
      driverCols:['司机','车辆','站点','进度','状态'],
      incidentCols:['案件','运单','类型','上报时间','状态'],
      assign:'分配'
    },
    disp: {
      title:'运单与调度', subtitle:'在所有通道上创建、编辑并调度运单。',
      create:'创建运单', edit:'编辑', assignDriver:'分配司机', changeStatus:'变更状态',
      scheduleRoute:'排定线路', reportIncident:'上报异常',
      cols:['运单号','客户','线路','司机','状态','操作'],
      statuses:['已收到申请','待审核','已确认','已排定取件','货物已接收','处理中','运输中','派送中','已送达','异常','已取消'],
      saved:'更改已保存。', assigned:'司机已分配。', incidentSaved:'异常已上报并建立案件。',
      selectDriver:'选择司机', selectStatus:'选择状态', unassigned:'未分配', apply:'应用', cancel:'取消',
      incidentType:'异常类型', incidentTypes:['货物损坏','派送失败','地址问题','延误','缺件'], incidentNotes:'备注'
    },
    addr: {
      title:'地址管理', add:'添加地址', edit:'编辑', remove:'删除', primary:'默认', setPrimary:'设为默认',
      types:['取件','派送','账单'], cols:['名称','地址','类型','联系人',''],
      empty:'暂无已保存地址。', saved:'地址已保存。',
      f:{name:'地址名称',address:'地址',city:'城市',zip:'邮政编码',contact:'联系人',phone:'电话',instructions:'派送说明'},
      rows:[
        {n:'巴亚蒙南部仓库',a:'巴亚蒙 167 号公路 4.2 公里, PR 00961',type:0,c:'R. Colón · +1 787 555 0142',primary:true},
        {n:'卡瓜斯中心门店',a:'卡瓜斯 Betances 街 88 号, PR 00725',type:1,c:'M. Díaz · +1 787 555 0177',primary:false},
        {n:'圣胡安办公室',a:'圣胡安 Roosevelt 大道 1204 号, PR 00920',type:1,c:'L. Ortiz · +1 787 555 0118',primary:false},
        {n:'账单 · 巴亚蒙',a:'巴亚蒙 167 号公路 4.2 公里, PR 00961',type:2,c:'billing@bayamon.com',primary:false}
      ]
    },
    support: {
      title:'客户支持', sub:'协调员将在下一个工作日内回复。',
      channelsT:'联系渠道', hoursT:'服务时间', hours:'周一至周五 · 8:00 – 18:00（AST）',
      channels:[{l:'WhatsApp Business',v:'+1 786 123 4567'},{l:'电话',v:'+1 786 123 4567'},{l:'邮箱',v:'info@tr3slog.com'},{l:'Telegram',v:'@TR3SLOG'},{l:'Discord',v:'discord.gg/tr3slog'}],
      formT:'创建工单', f:{subject:'主题',subjectPh:'索赔、进度跟进、账单…',ship:'相关运单',shipPh:'TR3S-0000-0000',msg:'留言',msgPh:'请描述您的需求'},
      submit:'提交工单', sent:'工单已创建，参考编号将通过邮件发送。',
      openT:'进行中的工单', open:[{id:'CS-0231',t:'货物损坏',st:'审核中',when:'7月25日'}]
    },
    rows: [
      {id:'TR3S-4587-8821',client:'Comercial Bayamón LLC',route:'迈阿密 → 圣胡安',svc:'拼箱',status:6,eta:'7月31日',driver:'E. Rivera'},
      {id:'TR3S-4587-8790',client:'Farmacia Del Valle',route:'圣胡安 → 蓬塞',svc:'末端配送',status:7,eta:'7月27日',driver:'J. Mejía'},
      {id:'TR3S-4587-8744',client:'Tienda Caguas Centro',route:'迈阿密 → 圣多明各',svc:'海运',status:8,eta:'7月22日',driver:'C. Núñez'},
      {id:'TR3S-4587-8702',client:'Almacén Bayamón Sur',route:'巴亚蒙 → 卡瓜斯',svc:'本地配送',status:0,eta:'—',driver:''},
      {id:'TR3S-4587-8698',client:'E-shop Isla Verde',route:'迈阿密 → 奥兰多',svc:'陆路货运',status:9,eta:'7月26日',driver:'P. Rivas'}
    ],
    invoices: [
      {id:'INV-1044',ship:'TR3S-4587-8821',date:'2026年7月24日',amount:'$1,025.00',paid:false},
      {id:'INV-1043',ship:'TR3S-4587-8790',date:'2026年7月21日',amount:'$318.00',paid:false},
      {id:'INV-1042',ship:'TR3S-4587-8744',date:'2026年7月14日',amount:'$1,240.00',paid:true},
      {id:'INV-1041',ship:'TR3S-4587-8698',date:'2026年7月8日',amount:'$640.00',paid:true}
    ],
    drivers: [
      {n:'E. Rivera',v:'Van 04',s:'18',p:'11 / 18',st:'在途'},
      {n:'J. Mejía',v:'Van 07',s:'14',p:'9 / 14',st:'在途'},
      {n:'C. Núñez',v:'卡车 02',s:'6',p:'6 / 6',st:'已完成'},
      {n:'P. Rivas',v:'Van 11',s:'0',p:'—',st:'可调度'}
    ],
    incidents: [
      {id:'CS-0231',ship:'TR3S-4587-8744',type:'货物损坏',when:'7月25日 · 10:12',st:'审核中'},
      {id:'CS-0230',ship:'TR3S-4587-8790',type:'派送失败',when:'7月24日 · 16:40',st:'已改期'}
    ]
  };
})();
