// 司机端 (21–30) — 简体中文
(function () {
  var root = window.TR3S_I18N = window.TR3S_I18N || {}; var d = root['zh-CN'] = root['zh-CN'] || {};
  d.drv = {
    shell: { app:'司机端', driver:'E. Rivera', vehicle:'Van 04 · PR-8842', hub:'圣胡安枢纽', online:'可接单', offline:'暂不可用', syncOn:'已同步', syncOff:'离线 · 3 项操作待同步', signout:'退出登录' },
    nav: { dash:'今日路线', routes:'我的路线', scan:'扫描', incidents:'异常', profile:'个人资料' },
    common: { gps:'GPS', timestamp:'日期与时间', photo:'照片', addPhoto:'拍照', signature:'签名', signHere:'在此签名', clear:'清除', notes:'备注', notesPh:'站点情况说明', save:'保存', submit:'提交', cancel:'取消', back:'返回', required:'请填写必填字段。', savedOffline:'已本地保存，恢复网络后将自动同步。', capturedAt:'采集于', condition:'包裹状况', conditions:['良好','包装已开封','已损坏'], qty:'件数', call:'拨打电话', message:'发送短信', navigate:'导航', eta:'预计到达', distance:'距离', duration:'时长', stops:'站点', vehicle:'车辆', status:'状态', audit:'审计记录' },
    dash: {
      title:'今日路线', date:'7月27日 星期一', start:'开始路线', pause:'暂停路线', resume:'继续路线', complete:'完成路线',
      kpis:[{l:'待取件',v:'4'},{l:'待派送',v:'7'},{l:'已完成站点',v:'11'},{l:'延误站点',v:'2'}],
      nextT:'下一站', alertsT:'提醒与异常',
      alerts:[{t:'第 13 站延误',d:'配送时间窗已超时 22 分钟。'},{t:'待处理异常 CS-0231',d:'货物损坏 · 等待处理指示。'}],
      progress:'路线进度', started:'路线进行中', notStarted:'路线尚未开始'
    },
    routes: {
      title:'我的路线', searchPh:'按路线、城市或日期搜索',
      tabs:['今日','即将进行','已完成'],
      cols:['路线','日期','站点','时长','车辆','状态'],
      empty:'该分区暂无路线。',
      items:[
        {id:'RT-2607-A',date:'7月27日',stops:'18',dur:'6 小时 20 分',veh:'Van 04',st:'进行中'},
        {id:'RT-2707-B',date:'7月28日',stops:'15',dur:'5 小时 40 分',veh:'Van 04',st:'已排定'},
        {id:'RT-2807-C',date:'7月29日',stops:'21',dur:'7 小时 10 分',veh:'Van 07',st:'已排定'},
        {id:'RT-2507-A',date:'7月26日',stops:'16',dur:'5 小时 55 分',veh:'Van 04',st:'已完成'},
        {id:'RT-2407-A',date:'7月25日',stops:'19',dur:'6 小时 45 分',veh:'Van 04',st:'已完成'}
      ]
    },
    route: {
      title:'路线详情', mapT:'路线地图', instructionsT:'路线说明',
      instructions:'从枢纽经 PR-22 向东出发。上午 11:00 前完成商业取件，随后按顺序完成住宅派送。',
      reorder:'调整站点顺序', reorderLocked:'调整顺序需运营授权。', reorderOn:'已获运营授权',
      moveUp:'上移', moveDown:'下移', totals:'路线合计',
      types:{pickup:'取件',delivery:'派送'},
      states:{done:'已完成',next:'下一站',pending:'待处理',late:'延误'}
    },
    stop: {
      title:'站点详情', instructionsT:'派送说明',
      instructions:'请在后侧装卸区交付，并联系当班主管。',
      pkgT:'包裹信息', pkg:'3 件 · 148 磅 · 拼箱',
      completePickup:'确认取件', completeDelivery:'确认派送', failed:'派送失败'
    },
    scan: {
      title:'扫描包裹', hint:'请将条码或二维码对准取景框。',
      manual:'手动输入', manualPh:'TR3S-0000-0000', scanBtn:'校验编码',
      verified:'包裹已校验并绑定到该站点。',
      invalid:'编码无效，请核对运单号。',
      duplicate:'该包裹在本路线中已扫描过。',
      historyT:'扫描记录', queueT:'离线队列', queueNote:'恢复网络后将自动上传。',
      history:[{id:'TR3S-4587-8821',t:'09:14',st:'已校验'},{id:'TR3S-4587-8790',t:'09:41',st:'已校验'},{id:'TR3S-4587-8744',t:'10:02',st:'队列中'}]
    },
    pickup: {
      title:'取件确认', received:'确认已收到货物',
      senderName:'寄件人姓名', senderPh:'交付货物人员姓名',
      done:'取件已确认，并记录 GPS 与时间。'
    },
    delivery: {
      title:'派送确认', recipient:'收件人姓名', recipientPh:'签收人员姓名',
      gpsVerified:'位置已在派送范围内核验',
      receipt:'交付凭证', receiptBtn:'生成凭证',
      done:'派送已完成，客户可查看凭证。'
    },
    failed: {
      title:'派送失败', reasonT:'标准原因',
      reasons:['收件人不在','地址错误','无法进入','收件人拒收','地点不安全','包裹损坏','待付款','其他已记录原因'],
      photoRequired:'该原因需上传照片。',
      nextT:'后续处理', next:['改期派送','退回枢纽'],
      done:'失败记录已提交，运营已收到通知。'
    },
    incident: {
      title:'上报异常', catT:'类别',
      cats:['车辆问题','事故','包裹损坏','安全隐患','线路受阻','客户纠纷','派送异常'],
      refT:'运单或路线编号', refPh:'TR3S-0000-0000 或 RT-0000-A',
      descT:'情况描述', descPh:'请描述发生的情况',
      sevT:'严重程度', sev:['低','中','高','紧急'],
      emergency:'联系紧急支援', submit:'提交给运营',
      done:'异常已提交给运营，案件 CS-0232 已建立。',
      openT:'我的异常',
      open:[{id:'CS-0231',t:'货物损坏',ship:'TR3S-4587-8744',when:'7月25日 · 10:12',st:'审核中',sev:'中'}]
    },
    profile: {
      title:'资料与证件', personalT:'个人信息',
      name:'姓名', id:'员工编号', phone:'电话', email:'邮箱',
      photoT:'司机照片', vehicleT:'分配车辆',
      docsT:'证件', docs:[
        {t:'驾驶证',n:'PR-4471882',exp:'有效期至 2028年3月14日',ok:true},
        {t:'车辆保险',n:'POL-99412',exp:'有效期至 2026年9月2日',ok:true},
        {t:'车辆年检',n:'INSP-2026-04',exp:'有效期至 2026年8月18日',ok:false}
      ],
      expSoon:'即将到期', valid:'有效',
      trainingT:'培训', training:[{t:'防御性驾驶',st:'已完成'},{t:'货物操作',st:'已完成'},{t:'异常处理流程',st:'待完成'}],
      emergencyT:'紧急联系人', emergency:'María Rivera · +1 787 555 0184',
      langT:'首选语言', securityT:'安全设置',
      security:['修改密码','两步验证','已授权设备']
    }
  };
})();
