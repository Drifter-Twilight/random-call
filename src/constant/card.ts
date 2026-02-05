export const MODE_TYPE: ModeEType = {
  FILE_AND_FORM: 'file_form', // 支持文件和表单
  NO_DATA: 'no_data',       // 无需数据，直接进入
}

export const CARD_STATUS: CardStatus = {
  STABLE: '稳定版',     // 稳定版
  DEVELOPING: '开发中', // 开发中
  COMING_SOON: '敬请期待', // 即将上线
}

export const CARD: Card[] = [{
  status: CARD_STATUS.STABLE,
  img: 'roll-call',
  title: '普通模式',
  desc: '最经典、最直接的点名方式。在所有学生名单中进行完全随机抽取，被选中的名字会以醒目的方式展示在屏幕中央。公平、高效，是日常课堂提问的得力助手，能快速集中学生的注意力，营造紧张又期待的氛围。',
  color: '#615DA4',
  needData: [{
    field: ['姓名', '奖罚'], // 表示这个字段支持匹配多个名称
    required: true,  
    probability: true,
    regex: /(?:^|[^\w])(学生(?:姓名|昵称|网名)?|姓名|学名|名字|学员|名称|昵称|网名|名|用户|奖励|惩罚|奖罚|抽奖(?:内容)?|奖罚内容|奖|罚|student(?:\s+name)?|students|name|nickname)(?:[^\w]|$)/gi }],
  modeType: MODE_TYPE.FILE_AND_FORM,
}, {
  status: CARD_STATUS.STABLE,
  img: 'wheel',
  title: '幸运转盘',
  desc: '所有学生的姓名被放置在一個多彩的转盘格子上。点击开始后，轮盘高速旋转，最终指针缓缓停下，指向本次的“幸运儿”。强烈的视觉指向性让结果揭晓充满仪式感。',
  color: '#68B88E',
  needData: [{ 
    field: ['姓名', '奖罚'], 
    required: true,  
    probability: true,
    regex: /(?:^|[^\w])(学生(?:姓名|昵称|网名)?|姓名|学名|名字|学员|名称|昵称|网名|名|用户|奖励|惩罚|奖罚|抽奖(?:内容)?|奖罚内容|奖|罚|student(?:\s+name)?|students|name|nickname)(?:[^\w]|$)/gi }],
  modeType: MODE_TYPE.FILE_AND_FORM,
}, {
  status: CARD_STATUS.STABLE,
  img: 'sphere',
  title: '3D粒子球',
  desc: '所有姓名化作无数粒子，在三维空间中环绕、飞舞，随着您一声令下，粒子们碰撞汇聚，最终其中一个名字被“赋能”放大，从球体中脱颖而出，成为被选中的学生。',
  color: '#FCC307',
  needData: [{ 
    field: ['姓名', '奖罚'], 
    required: true,  
    probability: true,
    regex: /(?:^|[^\w])(学生(?:姓名|昵称|网名)?|姓名|学名|名字|学员|名称|昵称|网名|名|用户|奖励|惩罚|奖罚|抽奖(?:内容)?|奖罚内容|奖|罚|student(?:\s+name)?|students|name|nickname)(?:[^\w]|$)/gi }],
  modeType: MODE_TYPE.FILE_AND_FORM,
}, {
  status: CARD_STATUS.DEVELOPING,
  img: 'fate-card',
  title: '命运卡',
  desc: '点名与随机事件的美妙结合。被点名的学生会附赠一张随机“命运卡”。卡牌内容千奇百怪：可能是奖励性的“免答卡一次”、“同桌代答”，也可能是趣味惩罚式的“模仿一个表情”、“唱一首歌”，甚至是学习任务类的“获得一个附加思考题”。',
  color: '#815C94',
  needData: [{ 
    field: ['姓名', '奖罚'], 
    required: true,  
    probability: true,
    regex: /(?:^|[^\w])(学生(?:姓名|昵称|网名)?|姓名|学名|名字|学员|名称|昵称|网名|名|用户|奖励|惩罚|奖罚|抽奖(?:内容)?|奖罚内容|奖|罚|student(?:\s+name)?|students|name|nickname)(?:[^\w]|$)/gi 
  }, { 
    field: ['命运卡内容'], 
    required: false, 
    probability: true, 
    default: ['免答一次', '同桌代答', '指定一人回答', '下一个问题也由你回答'],
    regex: /(?:^|[^\w\u4e00-\u9fa5])(命运|命运卡|卡牌|内容|事项|任务|奖励|惩罚)(?:[^\w\u4e00-\u9fa5]|$)/gi
  }],
  modeType: MODE_TYPE.FILE_AND_FORM,
}]

// {
//     img: 'fate-card',
//     title: '命运卡',
//     desc: '点名与随机事件的美妙结合。被点名的学生会附赠一张随机“命运卡”。卡牌内容千奇百怪：可能是奖励性的“免答卡一次”、“同桌代答”，也可能是趣味惩罚式的“模仿一个表情”、“唱一首歌”，甚至是学习任务类的“获得一个附加思考题”。',
//     color: '#815C94',
//     needData: ['趣味互动', '随机事件'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//   }, {
//     img: 'slot-machine',
//     title: '老虎机',
//     desc: '模拟老虎机的刺激(健康无害版)。屏幕上是三个（或多个）不断滚动的名单栏。点击启动，名单飞速滚动，再点击停止，名单栏依次缓缓停下，当三个栏位显示同一个名字时，即宣告中选！',
//     color: '#EE2C79',
//     needData: ['炫彩动画', '悬念滚动'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//   }, {
//     img: 'gun',
//     title: '俄罗斯轮盘',
//     desc: '在安全的前提下，体验极限心跳。屏幕上是一把造型经典的左轮手枪，枪口绑着一个气球。手枪弹巢中有多个虚拟“空包弹”和唯一一颗“气球弹”。学生轮流点击扳机，枪管旋转击发。当“砰”的一声，屏幕上的气球爆开，则当前轮次的学生需要回答问题；若只是“咔”的一声空响，则安全过关。',
//     color: '#F8C7BE',
//     needData: ['刺激心跳', '概率博弈'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//   }, {
//     img: 'genshin',
//     title: '抽卡模式',
//     desc: '完美复刻热门抽卡游戏的激动人心。点名界面是一个华丽的卡池，点击“单抽”或“十连抽”，一道闪光划过，一张张绘制着学生姓名的“学员卡”被抽出，伴随着不同的稀有度光芒（3-5星）；5星稀有度的同学回答问题，4星稀有度的同学替补回答，3星稀有度的同学陪跑。',
//     color: '#1C2159',
//     needData: ['抽卡体验', '模拟游戏'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//   }, {
//     img: 'camera',
//     title: '人脸识别',
//     desc: '系统请求调用教室前方的摄像头，实时捕捉课堂画面，并用动态的方框随机精准地框定学生的脸庞。⚠此功能为纯前端实时人脸检测，非生物识别。系统仅在本地实时运行，不会录制、存储、上传任何照片或面部特征数据。',
//     color: '#838CC8',
//     needData: ['智能识别', '高效精准'],
//     modeType: MODE_TYPE.NO_DATA,
//   }, {
//     img: 'lucky-bag',
//     title: '幸运福袋',
//     desc: '惊喜与实惠的结合。学生们看到的不是名字，而是一个个外观相同、鼓鼓囊囊的“福袋”。点击抽取，一个福袋被打开，里面除了蹦出被选中的学生名字，还可能附带一个随机的小奖励，如“+1平时分”、“下次问题降低难度”、“获得老师的一句夸奖”等。',
//     color: '#F5FbFe',
//     needData: ['惊喜奖励', '趣味点名'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//   }, {
//     img: 'task-allocation',
//     title: '任务分配',
//     desc: '将随机点名与课堂/课外任务无缝衔接。用户可自定义任务池，系统随机抽取学生随机分配至不同任务中。实现“对人”与“对事”的完美结合。',
//     color: '#4781C3',
//     needData: ['目标导向', '节日氛围'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//   }, {
//     img: 'battle',
//     title: '分组对抗',
//     desc: '一键生成公平有趣的对抗小组。用户可预设需要分成的组数（如2组、4组），系统将根据全班名单，随机将学生均匀地分配到不同小组中。每组可以拥有自己的队名、颜色和虚拟旗帜，瞬间点燃学生的团队荣誉感和竞争欲望。',
//     color: '#F8C80F',
//     needData: ['团队合作', '公平分组'],
//     modeType: MODE_TYPE.FILE_AND_FORM,
//  }