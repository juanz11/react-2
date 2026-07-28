// 国际业务、集成与后台管理 (51–60) — 简体中文
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root['zh-CN'] = root['zh-CN'] || {};
  d.intl = {
    shell: { portal:'国际业务与管理', account:'TR3SLOG · 管理后台', signout:'退出登录', searchPh:'搜索运单、国家或集成',
      section:{intl:'国际物流',integ:'集成',admin:'管理'} },
    nav: { req:'国际运单申请', customs:'报关单据', cons:'集拼', track:'国际追踪', rates:'费率与限制', integ:'集成中心', api:'API 凭据', hooks:'Webhook 与事件', pricing:'价格与费率', analytics:'报表与分析' },
    common: { save:'保存', cancel:'取消', submit:'提交', back:'返回', next:'继续', view:'查看', download:'下载', add:'添加', edit:'编辑', remove:'移除', active:'启用', inactive:'停用', pending:'待处理', approved:'已批准', rejected:'已驳回', review:'审核中', empty:'暂无数据。', required:'请填写必填字段。', audit:'审计记录', version:'版本', effective:'生效期', export:'导出', restricted:'仅授权管理员可访问。', future:'未来拓展', test:'测试', connect:'连接', disconnect:'断开', lastSync:'最近同步', status:'状态', revoke:'吊销', copy:'复制', created:'创建时间', expires:'到期', lastUsed:'最近使用', notImplemented:'尚未实现' },
    req: {
      title:'国际运单申请', sub:'现有市场：美国、波多黎各与多米尼加共和国。',
      originT:'起运国家', destT:'目的国家',
      countries:[{n:'美国',future:false},{n:'波多黎各',future:false},{n:'多米尼加共和国',future:false},{n:'委内瑞拉',future:true}],
      f:{sender:'寄件方',senderPh:'完整姓名与地址',recipient:'收件方',recipientPh:'完整姓名与地址',cargo:'包裹或货物信息',cargoPh:'件数、重量、尺寸',value:'申报价值',valuePh:'$0.00',purpose:'寄送目的',service:'服务类型',mode:'运输偏好'},
      purposes:['商业销售','样品','个人使用','退货'],
      services:['拼箱','整车','单件包裹'],
      modes:['海运','空运'],
      docsT:'所需单据', docs:['商业发票','装箱单','寄件人身份证明','收件人授权'],
      quote:'申请报价', quoted:'申请已收到，协调员将发送国际报价。',
      futureNote:'委内瑞拉目前列为未来拓展，暂不接受申请。'
    },
    customs: {
      title:'报关单据', sub:'最终归类由人工复核确认，系统不会自动判定。',
      docsT:'案卷单据', docs:[{n:'商业发票',st:'approved'},{n:'装箱单',st:'review'},{n:'寄件人身份证明',st:'pending'}],
      lineT:'货物描述',
      f:{desc:'商品描述',descPh:'例如：铝制备件',qty:'数量',qtyPh:'120',value:'价值',valuePh:'$4,800.00',origin:'原产国',originPh:'美国',hs:'HS 编码',hsPh:'7616.99'},
      attachT:'附件', attach:['commercial-invoice.pdf','packing-list.pdf'],
      reviewT:'单据审核状态', reviewNote:'每份案卷在发运前均由合规复核人员校验。',
      submit:'提交审核', submitted:'案卷已提交合规审核。'
    },
    cons: {
      title:'集拼申请', incomingT:'仓库已收包裹',
      incoming:[
        {id:'PKG-88412',desc:'纸箱 · 电子产品',w:'12 磅',st:'已接收'},
        {id:'PKG-88407',desc:'信封 · 文件',w:'1 磅',st:'已接收'},
        {id:'PKG-88395',desc:'纸箱 · 备件',w:'34 磅',st:'已接收'},
        {id:'PKG-88377',desc:'半托 · 纺织品',w:'96 磅',st:'核验中'}
      ],
      selectNote:'请选择要合并为一个运单的包裹。', selected:'项已选择',
      prefsT:'集拼偏好', prefs:['满 4 件后集拼','按截止日期集拼','立即集拼'],
      repackT:'重新包装', repack:['保留原包装','重新包装并压缩体积'],
      measuresT:'重量与尺寸', weight:'预估总重', weightVal:'47 磅', dims:'预估尺寸', dimsVal:'24 x 20 x 18 英寸',
      chargesT:'预估费用', charges:[{l:'集拼费',v:'$45.00'},{l:'重新包装',v:'$18.00'},{l:'海运费',v:'$196.00'}], total:'预估合计', totalVal:'$259.00',
      approve:'批准集拼', approved:'集拼已批准，运单 CN-0421 已创建。', createShipment:'创建最终运单'
    },
    track: {
      title:'国际运单追踪', guide:'CN-0421 · TR3S-4587-8821',
      stagesT:'运单节点',
      stages:['起运地已接收','仓库处理','已集拼','出口单据','已离开起运地','运输中','已抵达目的地','海关查验','已放行','本地派送','已送达'],
      currentT:'当前节点', locationT:'当前位置', location:'圣胡安港, PR', etaT:'预计日期', eta:'2026年8月2日',
      docsT:'单据', docs:['商业发票','装箱单','出口报关单'],
      chargesT:'费用', charges:[{l:'国际运费',v:'$196.00'},{l:'目的地操作费',v:'$62.00'},{l:'单据费',v:'$45.00'}],
      excT:'异常', exc:[{t:'海关查验延长',d:'主管机关要求补充价值证明 · 7月27日'}]
    },
    rates: {
      title:'国际费率与限制', sub:'市场可用性、服务限制与受限物品。',
      cols:['国家','服务','预计时效','可用性'],
      rows:[
        {n:'美国',svc:'海运 · 空运 · 陆运',transit:'2 – 5 天',av:'active'},
        {n:'波多黎各',svc:'海运 · 空运 · 末端配送',transit:'3 – 6 天',av:'active'},
        {n:'多米尼加共和国',svc:'海运 · 空运',transit:'5 – 9 天',av:'active'},
        {n:'委内瑞拉',svc:'—',transit:'—',av:'future'}
      ],
      limitsT:'服务限制', limits:[{l:'单件最大重量',v:'150 磅'},{l:'最大尺寸',v:'48 x 40 x 60 英寸'},{l:'免复核申报价值',v:'$5,000.00'}],
      restrictedT:'受限物品', restricted:['锂电池','生鲜易腐品','处方药','二手电子设备'],
      prohibitedT:'禁运物品', prohibited:['危险品','非法物质','现金','武器弹药'],
      docsT:'单据要求', docsList:['商业发票','装箱单','有效身份证明'],
      disclaimer:'时效与费用均为预估。各市场海关可能要求额外查验。'
    },
    integ: {
      title:'集成中心', note:'仅显示已实现的集成；其余标记为尚未实现且无法连接。',
      cols:['集成','类别','状态','最近同步',''],
      items:[
        {n:'CSV / Excel 导出',cat:'数据',st:'connected',sync:'今天 · 09:12'},
        {n:'TR3SLOG Webhook',cat:'事件',st:'connected',sync:'今天 · 08:47'},
        {n:'TR3SLOG API',cat:'平台',st:'connected',sync:'今天 · 09:20'},
        {n:'电商平台',cat:'销售',st:'notImplemented',sync:'—'},
        {n:'财务系统',cat:'财务',st:'notImplemented',sync:'—'}
      ],
      statuses:{connected:'已连接',error:'异常',notImplemented:'尚未实现'},
      setup:'配置说明'
    },
    api: {
      title:'API 凭据', note:'仅限企业账户的授权管理员访问。',
      create:'创建密钥', envT:'环境', envs:['测试','生产'],
      scopesT:'密钥权限', scopes:['读取运单','创建运单','读取账单','读取追踪','管理 Webhook'],
      cols:['密钥','环境','权限','创建时间','最近使用',''],
      keys:[
        {id:'tr3s_live_••••4f8a',env:'生产',scopes:'3 项权限',created:'2026年6月12日',used:'今天 · 09:20'},
        {id:'tr3s_test_••••91c2',env:'测试',scopes:'5 项权限',created:'2026年5月2日',used:'7月24日 · 16:02'}
      ],
      secretOnce:'密钥的 Secret 仅在创建时显示一次，请妥善保存。',
      created:'密钥已创建。请立即复制 Secret，之后将不再显示。',
      warning:'请勿通过邮件或聊天工具分享凭据。如有泄露请立即吊销。',
      revoked:'密钥已吊销。', auditT:'审计历史',
      audit:[{t:'创建密钥 · tr3s_live',m:'L. Ortiz · 2026年6月12日 · 10:04'},{t:'更新权限 · tr3s_test',m:'L. Ortiz · 2026年6月18日 · 14:22'}]
    },
    hooks: {
      title:'Webhook 与事件通知',
      urlT:'Webhook 地址', urlPh:'https://api.yourcompany.com/tr3slog', urlErr:'请输入以 https:// 开头的有效地址。',
      eventsT:'事件', events:['运单已创建','取件已完成','运单运输中','运单已送达','派送失败','付款完成','索赔更新'],
      secretT:'签名 Secret', secret:'whsec_••••7d31', activeT:'端点状态',
      test:'发送测试', tested:'测试事件已发送至端点。', saved:'Webhook 配置已保存。',
      attemptsT:'投递记录', cols:['事件','时间','状态码','结果'],
      attempts:[
        {e:'运单已送达',d:'7月27日 · 09:14',code:'200',st:'ok'},
        {e:'付款完成',d:'7月26日 · 18:02',code:'500',st:'fail'},
        {e:'运单运输中',d:'7月26日 · 17:41',code:'200',st:'ok'}
      ],
      states:{ok:'已投递',fail:'失败',retry:'重试中'},
      retryNote:'失败事件将按递增间隔重试 5 次。'
    },
    pricing: {
      title:'价格与费率管理', sub:'任何费率变更均需审批并全程留痕。',
      cols:['服务','基础价','每英里','每磅','区域','附加费','生效期','状态'],
      rows:[
        {svc:'本地配送',base:'$12.00',dist:'$0.85',weight:'$0.34',zone:'PR-都会区',sur:'燃油 6%',eff:'2026年7月1日',st:'approved'},
        {svc:'末端配送',base:'$9.50',dist:'$0.72',weight:'$0.28',zone:'PR-全岛',sur:'燃油 6%',eff:'2026年7月1日',st:'approved'},
        {svc:'陆路货运',base:'$140.00',dist:'$1.90',weight:'$0.22',zone:'美国东南部',sur:'燃油 8%',eff:'2026年7月1日',st:'approved'},
        {svc:'集拼',base:'$45.00',dist:'—',weight:'$0.40',zone:'美国 → PR',sur:'国际 4%',eff:'2026年8月1日',st:'pending'},
        {svc:'国际海运',base:'$196.00',dist:'—',weight:'$0.51',zone:'美国 → RD',sur:'国际 6%',eff:'2026年8月1日',st:'pending'}
      ],
      contractT:'合约费率', contracts:[{n:'Comercial Bayamón LLC',d:'12% 折扣 · 固定线路',eff:'2026年6月1日 – 2027年5月31日'}],
      approvalT:'审批流程', approvalSteps:['运营创建','财务复核','管理层批准'],
      submitApproval:'提交审批', submitted:'变更已提交财务审批。',
      versionsT:'版本历史',
      versions:[{v:'v12',d:'2026年7月1日',who:'财务 · 已批准'},{v:'v11',d:'2026年4月1日',who:'财务 · 已批准'},{v:'v10',d:'2026年1月1日',who:'财务 · 已批准'}]
    },
    analytics: {
      title:'报表与分析中心', sub:'报表可用范围取决于角色的导出权限。',
      groups:[
        {t:'运营',items:['按周期派送量','线路执行率','按原因分类异常']},
        {t:'财务',items:['按服务收入','应收账款','退款与调整']},
        {t:'客户与账户',items:['按账户运量','客户绩效','待处理索赔']},
        {t:'国际',items:['按市场业务量','海关停留时长','每月集拼数']}
      ],
      scheduledT:'定时报表',
      scheduled:[{n:'按服务收入',f:'每月 · 1 日',who:'财务'},{n:'按原因分类异常',f:'每周 · 周一',who:'运营'}],
      permsT:'导出权限', perms:[{r:'财务',v:'PDF · Excel'},{r:'运营',v:'PDF'},{r:'只读',v:'不可导出'}],
      exported:'已按您的权限生成报表。'
    }
  };
})();
