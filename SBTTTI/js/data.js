/**
 * 专业版：每维 8 题，共 64 题。
 * 精简版：每维前 4 题，共 32 题（由 buildQuestionsShort 从全量截取）。
 */
const QUESTIONS_FULL = [
  // ===== HOR 1–8 =====
  {
    id: 1, dimension: "HOR",
    question: "路上看到好看的人你会？",
    options: [
      { text: "目不斜视走过去", score: 0 },
      { text: "偷偷瞄一眼", score: 33 },
      { text: "多看几眼", score: 66 },
      { text: "直接上去要微信", score: 100 }
    ]
  },
  {
    id: 2, dimension: "HOR",
    question: "你手机里存了多少张好看的人的照片？",
    options: [
      { text: "一张没有", score: 0 },
      { text: "偶尔存几张壁纸", score: 33 },
      { text: "有个专门的相册", score: 66 },
      { text: "内存告急", score: 100 }
    ]
  },
  {
    id: 3, dimension: "HOR",
    question: "看剧时你更关注？",
    options: [
      { text: "剧情逻辑", score: 0 },
      { text: "演员演技", score: 33 },
      { text: "主角颜值", score: 66 },
      { text: "有没有好看的人", score: 100 }
    ]
  },
  {
    id: 4, dimension: "HOR",
    question: "有人说你「好色」，你的第一反应是？",
    options: [
      { text: "当场否认并报警", score: 0 },
      { text: "尴尬笑笑糊弄过去", score: 33 },
      { text: "反问对方证据呢", score: 66 },
      { text: "谢谢夸奖", score: 100 }
    ]
  },
  {
    id: 5, dimension: "HOR",
    question: "刷到擦边内容，你的手指会？",
    options: [
      { text: "长按不感兴趣", score: 0 },
      { text: "秒划走装没看见", score: 33 },
      { text: "多看两眼再划", score: 66 },
      { text: "点进主页考古", score: 100 }
    ]
  },
  {
    id: 6, dimension: "HOR",
    question: "朋友脱单秀恩爱，你会？",
    options: [
      { text: "真心祝福并点赞", score: 0 },
      { text: "默默划过", score: 33 },
      { text: "阴阳两句玩笑", score: 66 },
      { text: "开始物色下一个", score: 100 }
    ]
  },
  {
    id: 7, dimension: "HOR",
    question: "如果颜值能氪金，你会？",
    options: [
      { text: "把钱省下来吃顿好的", score: 0 },
      { text: "观望等打折", score: 33 },
      { text: "小氪一点试试水", score: 66 },
      { text: "先贷一笔再说", score: 100 }
    ]
  },
  {
    id: 8, dimension: "HOR",
    question: "陌生异性找你拼车，你会？",
    options: [
      { text: "礼貌拒绝", score: 0 },
      { text: "看情况，人多再说", score: 33 },
      { text: "先打量三秒", score: 66 },
      { text: "已经在脑补剧情了", score: 100 }
    ]
  },

  // ===== WBD 9–16 =====
  {
    id: 9, dimension: "WBD",
    question: "深夜一个人的时候你会想什么？",
    options: [
      { text: "明天的工作学习", score: 0 },
      { text: "人生的意义", score: 33 },
      { text: "一些奇怪的脑洞", score: 66 },
      { text: "不可描述的幻想", score: 100 }
    ]
  },
  {
    id: 10, dimension: "WBD",
    question: "你有什么别人觉得奇怪的爱好？",
    options: [
      { text: "没有，很正常", score: 0 },
      { text: "有点小众但还好", score: 33 },
      { text: "比较猎奇", score: 66 },
      { text: "说了会被拉黑", score: 100 }
    ]
  },
  {
    id: 11, dimension: "WBD",
    question: "看到奇怪的东西你会？",
    options: [
      { text: "划走", score: 0 },
      { text: "看看是什么", score: 33 },
      { text: "仔细研究", score: 66 },
      { text: "收藏起来反复观看", score: 100 }
    ]
  },
  {
    id: 12, dimension: "WBD",
    question: "你的脑回路在别人眼里更像？",
    options: [
      { text: "笔直高速公路", score: 0 },
      { text: "偶尔绕个小弯", score: 33 },
      { text: "盘山公路", score: 66 },
      { text: "克莱因瓶", score: 100 }
    ]
  },
  {
    id: 13, dimension: "WBD",
    question: "你会往购物车加什么离谱东西？",
    options: [
      { text: "只放日用品", score: 0 },
      { text: "偶尔加个整蛊小物", score: 33 },
      { text: "赛博义体先加购", score: 66 },
      { text: "外星土壤样本", score: 100 }
    ]
  },
  {
    id: 14, dimension: "WBD",
    question: "别人说你「变态」，你会？",
    options: [
      { text: "严肃澄清", score: 0 },
      { text: "当玩笑听听", score: 33 },
      { text: "回一句彼此彼此", score: 66 },
      { text: "谢谢认可", score: 100 }
    ]
  },
  {
    id: 15, dimension: "WBD",
    question: "你最想拥有的超能力偏哪类？",
    options: [
      { text: "飞天遁地那种正经的", score: 0 },
      { text: "读心但可关闭", score: 33 },
      { text: "把梦导出成视频", score: 66 },
      { text: "让所有人同时尬住0.5秒", score: 100 }
    ]
  },
  {
    id: 16, dimension: "WBD",
    question: "解释不清自己的操作时，你会？",
    options: [
      { text: "认真复盘写小作文", score: 0 },
      { text: "算了不解释", score: 33 },
      { text: "甩锅给星座", score: 66 },
      { text: "宣称这是行为艺术", score: 100 }
    ]
  },

  // ===== SNL 17–24 =====
  {
    id: 17, dimension: "SNL",
    question: "参加聚会你通常是？",
    options: [
      { text: "角落里的蘑菇", score: 0 },
      { text: "和认识的人聊天", score: 33 },
      { text: "主动认识新朋友", score: 66 },
      { text: "全场最靓的仔", score: 100 }
    ]
  },
  {
    id: 18, dimension: "SNL",
    question: "电梯里遇到陌生人你会？",
    options: [
      { text: "假装看手机", score: 0 },
      { text: "尴尬微笑", score: 33 },
      { text: "点头打招呼", score: 66 },
      { text: "开始聊天", score: 100 }
    ]
  },
  {
    id: 19, dimension: "SNL",
    question: "你的微信好友数量？",
    options: [
      { text: "不到100", score: 0 },
      { text: "几百个", score: 33 },
      { text: "上千", score: 66 },
      { text: "满5000了", score: 100 }
    ]
  },
  {
    id: 20, dimension: "SNL",
    question: "冷场时刻有人讲笑话，你会？",
    options: [
      { text: "低头抠手机", score: 0 },
      { text: "礼貌假笑", score: 33 },
      { text: "接一句救场", score: 66 },
      { text: "站起来讲一个更冷的", score: 100 }
    ]
  },
  {
    id: 21, dimension: "SNL",
    question: "推销电话打进来，你会？",
    options: [
      { text: "秒挂", score: 0 },
      { text: "说不需要谢谢", score: 33 },
      { text: "反问对方KPI", score: 66 },
      { text: "先聊五分钟再挂", score: 100 }
    ]
  },
  {
    id: 22, dimension: "SNL",
    question: "路上被路人搭话，你会？",
    options: [
      { text: "加快脚步", score: 0 },
      { text: "摇头摆手", score: 33 },
      { text: "听完再决定", score: 66 },
      { text: "先反问对方从哪来", score: 100 }
    ]
  },
  {
    id: 23, dimension: "SNL",
    question: "直播间让你上麦，你会？",
    options: [
      { text: "装掉线", score: 0 },
      { text: "打字拒绝", score: 33 },
      { text: "开麦说两句", score: 66 },
      { text: "直接表演才艺", score: 100 }
    ]
  },
  {
    id: 24, dimension: "SNL",
    question: "线上会议不小心开麦，你会？",
    options: [
      { text: "瞬间静音并道歉", score: 0 },
      { text: "假装咳嗽掩饰", score: 33 },
      { text: "将错就错讲两句", score: 66 },
      { text: "顺势主持一下", score: 100 }
    ]
  },

  // ===== BLZ 25–32 =====
  {
    id: 25, dimension: "BLZ",
    question: "遇到困难你第一反应是？",
    options: [
      { text: "想办法解决", score: 0 },
      { text: "先查查攻略", score: 33 },
      { text: "拖一拖再说", score: 66 },
      { text: "算了不干了", score: 100 }
    ]
  },
  {
    id: 26, dimension: "BLZ",
    question: "周末你会？",
    options: [
      { text: "安排满满当当", score: 0 },
      { text: "有点计划", score: 33 },
      { text: "睡到自然醒再说", score: 66 },
      { text: "床上躺两天", score: 100 }
    ]
  },
  {
    id: 27, dimension: "BLZ",
    question: "减肥/健身计划执行情况？",
    options: [
      { text: "雷打不动坚持", score: 0 },
      { text: "偶尔偷懒", score: 33 },
      { text: "三天打鱼两天晒网", score: 66 },
      { text: "计划是什么？", score: 100 }
    ]
  },
  {
    id: 28, dimension: "BLZ",
    question: "闹钟响了第几遍你才起？",
    options: [
      { text: "第一遍就弹射", score: 0 },
      { text: "第二遍勉强", score: 33 },
      { text: "第五遍起不来", score: 66 },
      { text: "闹钟是氛围组", score: 100 }
    ]
  },
  {
    id: 29, dimension: "BLZ",
    question: "论文/DDL前一天你在？",
    options: [
      { text: "已经收尾检查格式", score: 0 },
      { text: "主体写完在润色", score: 33 },
      { text: "新建文档写标题", score: 66 },
      { text: "先点杯奶茶再说", score: 100 }
    ]
  },
  {
    id: 30, dimension: "BLZ",
    question: "运动APP催你训练，你会？",
    options: [
      { text: "立刻换衣服开练", score: 0 },
      { text: "改明天提醒", score: 33 },
      { text: "卸载保平安", score: 66 },
      { text: "把APP静音当没看见", score: 100 }
    ]
  },
  {
    id: 31, dimension: "BLZ",
    question: "你计划表里打勾的比例？",
    options: [
      { text: "80% 以上", score: 0 },
      { text: "一半左右", score: 33 },
      { text: "偶尔打一勾骗自己", score: 66 },
      { text: "计划表用来垫桌脚", score: 100 }
    ]
  },
  {
    id: 32, dimension: "BLZ",
    question: "有人说你「躺平」，你会？",
    options: [
      { text: "列举本周加班记录", score: 0 },
      { text: "解释只是阶段性休息", score: 33 },
      { text: "回个躺平表情包", score: 66 },
      { text: "邀请对方一起躺", score: 100 }
    ]
  },

  // ===== PXC 33–40 =====
  {
    id: 33, dimension: "PXC",
    question: "照镜子时你觉得自己？",
    options: [
      { text: "好丑啊", score: 0 },
      { text: "还行吧", score: 33 },
      { text: "有点好看", score: 66 },
      { text: "绝世大美人", score: 100 }
    ]
  },
  {
    id: 34, dimension: "PXC",
    question: "被人表白你的反应？",
    options: [
      { text: "？？？为什么是我", score: 0 },
      { text: "有点开心", score: 33 },
      { text: "意料之中", score: 66 },
      { text: "终于来了", score: 100 }
    ]
  },
  {
    id: 35, dimension: "PXC",
    question: "你觉得自己最大的优点是？",
    options: [
      { text: "想不出来", score: 0 },
      { text: "有几个吧", score: 33 },
      { text: "挺多的", score: 66 },
      { text: "太多了说不完", score: 100 }
    ]
  },
  {
    id: 36, dimension: "PXC",
    question: "别人夸你，你会？",
    options: [
      { text: "立刻否认并自卑", score: 0 },
      { text: "谢谢然后害羞", score: 33 },
      { text: "顺势自夸两句", score: 66 },
      { text: "反问对方是不是暗恋", score: 100 }
    ]
  },
  {
    id: 37, dimension: "PXC",
    question: "发自拍前修图强度？",
    options: [
      { text: "原图直出", score: 0 },
      { text: "轻度滤镜", score: 33 },
      { text: "推脸推到天明", score: 66 },
      { text: "换头级工程", score: 100 }
    ]
  },
  {
    id: 38, dimension: "PXC",
    question: "竞争岗位你内心胜率？",
    options: [
      { text: "基本是陪跑", score: 0 },
      { text: "有机会但不多", score: 33 },
      { text: "五五开", score: 66 },
      { text: "舍我其谁", score: 100 }
    ]
  },
  {
    id: 39, dimension: "PXC",
    question: "被拒绝后你的解释是？",
    options: [
      { text: "都是我不好", score: 0 },
      { text: "缘分未到", score: 33 },
      { text: "对方没眼光", score: 66 },
      { text: "对方损失一个亿", score: 100 }
    ]
  },
  {
    id: 40, dimension: "PXC",
    question: "被说「普通」，你会？",
    options: [
      { text: "默默记小本本", score: 0 },
      { text: "自嘲缓解尴尬", score: 33 },
      { text: "普通也是稀缺款", score: 66 },
      { text: "普通？你什么眼神", score: 100 }
    ]
  },

  // ===== NJD 41–48 =====
  {
    id: 41, dimension: "NJD",
    question: "看到别人加班你会？",
    options: [
      { text: "关我啥事", score: 0 },
      { text: "有点焦虑", score: 33 },
      { text: "我也要加", score: 66 },
      { text: "我比他更晚", score: 100 }
    ]
  },
  {
    id: 42, dimension: "NJD",
    question: "朋友圈看到别人晒成就？",
    options: [
      { text: "点个赞划走", score: 0 },
      { text: "有点羡慕", score: 33 },
      { text: "我也要发", score: 66 },
      { text: "我要发更好的", score: 100 }
    ]
  },
  {
    id: 43, dimension: "NJD",
    question: "买东西时你会？",
    options: [
      { text: "喜欢就买", score: 0 },
      { text: "看看评价", score: 33 },
      { text: "货比三家", score: 66 },
      { text: "全网比价找到最低", score: 100 }
    ]
  },
  {
    id: 44, dimension: "NJD",
    question: "同龄人比你先升职，你会？",
    options: [
      { text: "祝福并学习", score: 0 },
      { text: "表面祝福内心酸", score: 33 },
      { text: "连夜改简历", score: 66 },
      { text: "开始内卷加班", score: 100 }
    ]
  },
  {
    id: 45, dimension: "NJD",
    question: "同事被表扬你没被点名，你会？",
    options: [
      { text: "无所谓下次努力", score: 0 },
      { text: "有点失落", score: 33 },
      { text: "会后私聊领导", score: 66 },
      { text: "当场补充自己的贡献", score: 100 }
    ]
  },
  {
    id: 46, dimension: "NJD",
    question: "刷到同龄人暴富，你会？",
    options: [
      { text: "划走不想看", score: 0 },
      { text: "羡慕三秒", score: 33 },
      { text: "研究对方路径", score: 66 },
      { text: "焦虑到失眠", score: 100 }
    ]
  },
  {
    id: 47, dimension: "NJD",
    question: "健身博主每天打卡，你会？",
    options: [
      { text: "点个赞完事", score: 0 },
      { text: "收藏等于练了", score: 33 },
      { text: "跟着练两天", score: 66 },
      { text: "办年卡然后吃灰", score: 100 }
    ]
  },
  {
    id: 48, dimension: "NJD",
    question: "排队发现有人插队，你会？",
    options: [
      { text: "忍忍算了", score: 0 },
      { text: "眼神抗议", score: 33 },
      { text: "礼貌提醒", score: 66 },
      { text: "大声正义执行", score: 100 }
    ]
  },

  // ===== ZTD 49–56 =====
  {
    id: 49, dimension: "ZTD",
    question: "遇到傻X你会？",
    options: [
      { text: "忍忍算了", score: 0 },
      { text: "心里骂", score: 33 },
      { text: "阴阳怪气", score: 66 },
      { text: "直接开喷", score: 100 }
    ]
  },
  {
    id: 50, dimension: "ZTD",
    question: "朋友问你衣服好看吗？",
    options: [
      { text: "好看好看", score: 0 },
      { text: "挺好的", score: 33 },
      { text: "还行吧不太适合你", score: 66 },
      { text: "丑，换一件", score: 100 }
    ]
  },
  {
    id: 51, dimension: "ZTD",
    question: "你说话的风格？",
    options: [
      { text: "温柔委婉", score: 0 },
      { text: "比较直接", score: 33 },
      { text: "有点毒舌", score: 66 },
      { text: "人形弹幕", score: 100 }
    ]
  },
  {
    id: 52, dimension: "ZTD",
    question: "有人阴阳你，你会？",
    options: [
      { text: "装听不懂", score: 0 },
      { text: "微笑结束话题", score: 33 },
      { text: "阴阳回去", score: 66 },
      { text: "三连反问让对方破防", score: 100 }
    ]
  },
  {
    id: 53, dimension: "ZTD",
    question: "群里有人发广告，你会？",
    options: [
      { text: "无视", score: 0 },
      { text: "私聊提醒撤回", score: 33 },
      { text: "at管理员", score: 66 },
      { text: "用梗把广告埋了", score: 100 }
    ]
  },
  {
    id: 54, dimension: "ZTD",
    question: "工作群发错对象，你会？",
    options: [
      { text: "秒撤回装死", score: 0 },
      { text: "道歉补一句发错", score: 33 },
      { text: "自嘲缓解", score: 66 },
      { text: "顺势讲个段子", score: 100 }
    ]
  },
  {
    id: 55, dimension: "ZTD",
    question: "亲戚问工资，你会？",
    options: [
      { text: "含糊带过", score: 0 },
      { text: "说个区间", score: 33 },
      { text: "反问对方退休金", score: 66 },
      { text: "报一个离谱数字", score: 100 }
    ]
  },
  {
    id: 56, dimension: "ZTD",
    question: "被开玩笑过头，你会？",
    options: [
      { text: "尬笑忍了", score: 0 },
      { text: "认真说别这样", score: 33 },
      { text: "开个更狠的玩笑", score: 66 },
      { text: "当场怼到对方闭嘴", score: 100 }
    ]
  },

  // ===== ZHN 57–64 =====
  {
    id: 57, dimension: "ZHN",
    question: "你的朋友圈风格？",
    options: [
      { text: "很少发", score: 0 },
      { text: "正常分享", score: 33 },
      { text: "有点抽象", score: 66 },
      { text: "朋友看不懂但大受震撼", score: 100 }
    ]
  },
  {
    id: 58, dimension: "ZHN",
    question: "无聊的时候你会？",
    options: [
      { text: "刷刷手机", score: 0 },
      { text: "看剧看书", score: 33 },
      { text: "搞点小创作", score: 66 },
      { text: "整点狠活", score: 100 }
    ]
  },
  {
    id: 59, dimension: "ZHN",
    question: "朋友怎么形容你？",
    options: [
      { text: "正常人", score: 0 },
      { text: "有点意思", score: 33 },
      { text: "脑回路清奇", score: 66 },
      { text: "你是什么物种", score: 100 }
    ]
  },
  {
    id: 60, dimension: "ZHN",
    question: "你的梗密度大概是？",
    options: [
      { text: "几乎不玩梗", score: 0 },
      { text: "偶尔一句", score: 33 },
      { text: "三句不离梗", score: 66 },
      { text: "人形梗百科", score: 100 }
    ]
  },
  {
    id: 61, dimension: "ZHN",
    question: "线上表情包强度？",
    options: [
      { text: "系统默认", score: 0 },
      { text: "熊猫头够用", score: 33 },
      { text: "收藏夹很厚", score: 66 },
      { text: "用表情包讲完整故事", score: 100 }
    ]
  },
  {
    id: 62, dimension: "ZHN",
    question: "你会主动制造名场面吗？",
    options: [
      { text: "从不，怕社死", score: 0 },
      { text: "偶尔失手变名场面", score: 33 },
      { text: "小整一下活跃气氛", score: 66 },
      { text: "没有场面就创造场面", score: 100 }
    ]
  },
  {
    id: 63, dimension: "ZHN",
    question: "朋友说你「抽象」，你会？",
    options: [
      { text: "认真解释我不抽象", score: 0 },
      { text: "尴尬一笑", score: 33 },
      { text: "回一句你更抽象", score: 66 },
      { text: "当场升级抽象等级", score: 100 }
    ]
  },
  {
    id: 64, dimension: "ZHN",
    question: "群聊冷场你会？",
    options: [
      { text: "潜水保平安", score: 0 },
      { text: "发个表情包", score: 33 },
      { text: "抛个话题", score: 66 },
      { text: "发一段让全员沉默的狠活", score: 100 }
    ]
  }
];

const DIMENSIONS = [
  { key: "HOR", name: "好色指数", icon: "💗" },
  { key: "WBD", name: "变态程度", icon: "🌀" },
  { key: "SNL", name: "社牛指数", icon: "🗣️" },
  { key: "BLZ", name: "摆烂指数", icon: "🛋️" },
  { key: "PXC", name: "普信程度", icon: "😎" },
  { key: "NJD", name: "内卷指数", icon: "📚" },
  { key: "ZTD", name: "嘴替程度", icon: "👄" },
  { key: "ZHN", name: "整活能力", icon: "🎪" }
];

function buildQuestionsShort(full) {
  const byDim = {};
  DIMENSIONS.forEach(function (d) {
    byDim[d.key] = [];
  });
  full.forEach(function (q) {
    byDim[q.dimension].push(q);
  });
  const out = [];
  DIMENSIONS.forEach(function (d) {
    for (var i = 0; i < 4; i++) {
      out.push(byDim[d.key][i]);
    }
  });
  return out;
}

const QUESTIONS_SHORT = buildQuestionsShort(QUESTIONS_FULL);

const TAG_RULES = {
  single: [
    { dimension: "HOR", min: 80, tag: "LSP" },
    { dimension: "WBD", min: 80, tag: "混沌邪恶" },
    { dimension: "SNL", min: 80, tag: "社交恐怖分子" },
    { dimension: "BLZ", min: 80, tag: "摆烂之王" },
    { dimension: "PXC", min: 80, tag: "普信天花板" },
    { dimension: "NJD", min: 80, tag: "卷王之王" },
    { dimension: "ZTD", min: 80, tag: "嘴替本替" },
    { dimension: "ZHN", min: 80, tag: "抽象带师" }
  ],
  combo: [
    {
      conditions: [{ dimension: "HOR", min: 70 }, { dimension: "WBD", min: 70 }],
      tag: "危险人物"
    },
    {
      conditions: [{ dimension: "BLZ", min: 70 }, { dimension: "SNL", max: 30 }],
      tag: "社恐废物"
    },
    {
      conditions: [{ dimension: "PXC", min: 70 }, { dimension: "NJD", max: 30 }],
      tag: "快乐傻瓜"
    },
    {
      conditions: [{ dimension: "ZTD", min: 70 }, { dimension: "ZHN", min: 70 }],
      tag: "互联网嘴替"
    },
    {
      conditions: [
        { dimension: "HOR", max: 30 },
        { dimension: "WBD", max: 30 },
        { dimension: "BLZ", max: 30 }
      ],
      tag: "正常人类(稀有)"
    }
  ]
};

/**
 * 人格标签 → emoji 数组（长度 2～4，针对标签气质；展示时再拼副标签，最多凑满 4 个）
 * 彩蛋 5 个 emoji：见 getResultEmojiString 内 shouldEasterFiveEmoji
 */
const TAG_EMOJI_LIST = {
  LSP: ["😏", "🤓"],
  混沌邪恶: ["👿", "🤪", "🌀", "😈"],
  社交恐怖分子: ["🤗", "😁", "🎤"],
  摆烂之王: ["🥱", "🛋️"],
  普信天花板: ["😎", "🤳", "✨", "🦚"],
  卷王之王: ["📚", "🔥"],
  嘴替本替: ["😼", "🗣️", "💢"],
  抽象带师: ["👾", "🤣", "🐱‍🚀"],
  危险人物: ["👿", "😏"],
  社恐废物: ["🙈", "😶", "🫥"],
  快乐傻瓜: ["😊", "🤪", "🎉"],
  互联网嘴替: ["😼", "📱"],
  "正常人类(稀有)": ["🤓", "✅", "🌿"],
  潜在LSP: ["😊", "👀"],
  隐藏怪人: ["👽", "🤔", "🧪", "🔬"],
  社交达人: ["🤗", "😁"],
  摆烂预备役: ["🥱", "📺", "🍿"],
  有点自信: ["😎", "🙂"],
  卷的胚子: ["📈", "😰", "☕"],
  嘴上功夫: ["😼", "💬", "⚡"],
  整活萌新: ["🤣", "🎪"]
};

const EMOJI_EASTER_FIVE = ["🎲", "🤹", "✨", "🌈", "🦄"];

function shouldEasterFiveEmoji(tags, gender, zodiac) {
  if (!tags || !tags.length) return false;
  if (tags.indexOf("正常人类(稀有)") !== -1) return true;
  if (gender === "女" && zodiac === "双子座") return true;
  return false;
}

function getResultEmojiString(tags, gender, zodiac) {
  gender = gender || "不愿透露";
  zodiac = zodiac || "未知";
  if (!tags || !tags.length) return "🤣 😊";
  if (shouldEasterFiveEmoji(tags, gender, zodiac)) {
    return EMOJI_EASTER_FIVE.join(" ");
  }
  var mainArr = TAG_EMOJI_LIST[tags[0]];
  if (!mainArr || !mainArr.length) mainArr = ["🤣", "😊"];
  var out = mainArr.slice();
  for (var i = 1; i < tags.length && out.length < 4; i++) {
    var sub = TAG_EMOJI_LIST[tags[i]];
    if (sub && sub.length) {
      var e = sub[0];
      if (out.indexOf(e) === -1) out.push(e);
    }
  }
  return out.join(" ");
}

/** 八维倍率工具：单维合成后限制在 [PROFILE_MULT_MIN, PROFILE_MULT_MAX] */
const PROFILE_MULT_MIN = 0.7;
const PROFILE_MULT_MAX = 1.3;

function neutralDimMod() {
  var o = {};
  DIMENSIONS.forEach(function (d) {
    o[d.key] = 1;
  });
  return o;
}

function dimMod(hor, wbd, snl, blz, pxc, njd, ztd, zhn) {
  return { HOR: hor, WBD: wbd, SNL: snl, BLZ: blz, PXC: pxc, NJD: njd, ZTD: ztd, ZHN: zhn };
}

const GENDER_DIM_MOD = {
  男: dimMod(1.08, 1.0, 0.96, 1.02, 1.0, 1.06, 0.94, 1.04),
  女: dimMod(0.94, 1.02, 1.08, 0.98, 1.04, 0.92, 1.06, 0.98),
  其他: neutralDimMod(),
  不愿透露: neutralDimMod()
};

const ZODIAC_DIM_MOD = {
  未知: neutralDimMod(),
  白羊座: dimMod(1.1, 0.92, 1.12, 0.9, 1.05, 1.0, 0.95, 1.08),
  金牛座: dimMod(0.92, 0.95, 0.9, 1.15, 0.95, 0.94, 0.92, 0.9),
  双子座: dimMod(1.0, 1.18, 1.14, 0.88, 1.0, 0.9, 1.1, 1.2),
  巨蟹座: dimMod(0.95, 1.0, 1.08, 1.06, 0.92, 0.88, 0.9, 0.94),
  狮子座: dimMod(1.06, 1.0, 1.18, 0.92, 1.2, 1.04, 1.0, 1.1),
  处女座: dimMod(0.9, 1.08, 0.88, 1.0, 0.88, 1.2, 1.12, 0.92),
  天秤座: dimMod(1.04, 0.95, 1.15, 0.95, 1.1, 0.92, 1.0, 1.0),
  天蝎座: dimMod(1.12, 1.15, 0.9, 0.95, 0.95, 1.1, 1.18, 1.0),
  射手座: dimMod(1.05, 1.0, 1.2, 0.9, 1.08, 0.9, 0.95, 1.15),
  摩羯座: dimMod(0.88, 0.9, 0.88, 1.0, 0.9, 1.25, 0.95, 0.88),
  水瓶座: dimMod(0.95, 1.2, 1.05, 1.0, 1.0, 0.88, 1.0, 1.22),
  双鱼座: dimMod(1.08, 1.1, 1.0, 1.12, 0.92, 0.85, 0.88, 1.1)
};

function applyProfileModifiers(rawScores, gender, zodiac) {
  var g = GENDER_DIM_MOD[gender] || GENDER_DIM_MOD["不愿透露"];
  var z = ZODIAC_DIM_MOD[zodiac] || ZODIAC_DIM_MOD["未知"];
  var out = {};
  DIMENSIONS.forEach(function (d) {
    var gm = g[d.key] != null ? g[d.key] : 1;
    var zm = z[d.key] != null ? z[d.key] : 1;
    var m = gm * zm;
    if (m < PROFILE_MULT_MIN) m = PROFILE_MULT_MIN;
    if (m > PROFILE_MULT_MAX) m = PROFILE_MULT_MAX;
    var v = Math.round((rawScores[d.key] || 0) * m);
    if (v < 0) v = 0;
    if (v > 100) v = 100;
    out[d.key] = v;
  });
  return out;
}

const COMMENTS = {
  HOR: { low: "清心寡欲，四大皆空", mid: "正常人类，偶尔心动", high: "眼睛不知道往哪放" },
  WBD: { low: "思维正常，人间清醒", mid: "偶尔脑洞大开", high: "脑回路常人难以理解" },
  SNL: { low: "社恐本恐，不想出门", mid: "看情况社交", high: "出门买菜都能交三个朋友" },
  BLZ: { low: "卷王本王，永动机", mid: "偶尔躺一躺", high: "能躺着绝不坐着" },
  PXC: { low: "我不配.jpg", mid: "有点自信但不多", high: "虽然普通但就是很自信" },
  NJD: { low: "佛系青年，随缘", mid: "偶尔卷一卷", high: "看到别人努力就焦虑" },
  ZTD: { low: "嘴笨选手，吵架必输", mid: "看情况发挥", high: "说话能让人三天睡不着" },
  ZHN: { low: "平淡如水，岁月静好", mid: "偶尔整点小活", high: "每天都在刷新人类下限" }
};
