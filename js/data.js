// 六十四卦完整数据 (King Wen order)
// binary: 6-char string, bottom-to-top. char 0=初爻, char 5=上爻. 1=yin(阳), 0=yin(阴)

var HEXAGRAMS = [
  { // 1. 乾为天
    id: 1, name: '乾为天', binary: '111111', upperBinary: '111', lowerBinary: '111',
    judgment: '乾：元，亨，利，贞。',
    lines: [
      { position: 1, label: '初九', text: '潜龙，勿用。' },
      { position: 2, label: '九二', text: '见龙在田，利见大人。' },
      { position: 3, label: '九三', text: '君子终日乾乾，夕惕若厉，无咎。' },
      { position: 4, label: '九四', text: '或跃在渊，无咎。' },
      { position: 5, label: '九五', text: '飞龙在天，利见大人。' },
      { position: 6, label: '上九', text: '亢龙，有悔。' }
    ],
    allChanging: '用九：见群龙无首，吉。',
    interpretation: '乾卦六爻皆阳，象征天道运行、刚健不息。得此卦者，运势正盛，宜积极进取，发挥主动，但须秉持正道，戒骄戒躁。',
    advice: '当前处于上升期，应把握时机主动作为。事业、学业皆有进展之兆，但高处不胜寒，切记谦虚守正，不可恃强凌弱。'
  },
  { // 2. 坤为地
    id: 2, name: '坤为地', binary: '000000', upperBinary: '000', lowerBinary: '000',
    judgment: '坤：元，亨，利牝马之贞。君子有攸往，先迷后得主，利。西南得朋，东北丧朋。安贞吉。',
    lines: [
      { position: 1, label: '初六', text: '履霜，坚冰至。' },
      { position: 2, label: '六二', text: '直方大，不习无不利。' },
      { position: 3, label: '六三', text: '含章可贞，或从王事，无成有终。' },
      { position: 4, label: '六四', text: '括囊，无咎无誉。' },
      { position: 5, label: '六五', text: '黄裳，元吉。' },
      { position: 6, label: '上六', text: '龙战于野，其血玄黄。' }
    ],
    allChanging: '用六：利永贞。',
    interpretation: '坤卦六爻皆阴，象征大地柔顺、承载包容。得此卦者，宜以柔克刚，顺势而为，厚德载物。不宜贸然出击。',
    advice: '此时宜守不宜攻，以柔顺之姿处世。多倾听、多配合，厚积薄发。耐心等待时机，不可强求速成。'
  },
  { // 3. 水雷屯
    id: 3, name: '水雷屯', binary: '100010', upperBinary: '010', lowerBinary: '100',
    judgment: '屯：元，亨，利，贞。勿用有攸往，利建侯。',
    lines: [
      { position: 1, label: '初九', text: '磐桓，利居贞，利建侯。' },
      { position: 2, label: '六二', text: '屯如邅如，乘马班如。匪寇婚媾，女子贞不字，十年乃字。' },
      { position: 3, label: '六三', text: '即鹿无虞，惟入于林中，君子几不如舍，往吝。' },
      { position: 4, label: '六四', text: '乘马班如，求婚媾，往吉，无不利。' },
      { position: 5, label: '九五', text: '屯其膏，小贞吉，大贞凶。' },
      { position: 6, label: '上六', text: '乘马班如，泣血涟如。' }
    ],
    interpretation: '屯卦象征万物初生、创业艰难。雷在水下，欲动而受阻。得此卦者，万事开头难，须有耐心，稳扎稳打。',
    advice: '当前处于起步阶段，困难重重是正常的。勿急于求成，宜积蓄力量，等待时机。适合打好基础，不宜冒进扩张。'
  },
  { // 4. 山水蒙
    id: 4, name: '山水蒙', binary: '010001', upperBinary: '001', lowerBinary: '010',
    judgment: '蒙：亨。匪我求童蒙，童蒙求我。初筮告，再三渎，渎则不告。利贞。',
    lines: [
      { position: 1, label: '初六', text: '发蒙，利用刑人，用说桎梏，以往吝。' },
      { position: 2, label: '九二', text: '包蒙，吉。纳妇，吉。子克家。' },
      { position: 3, label: '六三', text: '勿用取女，见金夫，不有躬，无攸利。' },
      { position: 4, label: '六四', text: '困蒙，吝。' },
      { position: 5, label: '六五', text: '童蒙，吉。' },
      { position: 6, label: '上九', text: '击蒙，不利为寇，利御寇。' }
    ],
    interpretation: '蒙卦象征启蒙教育、智慧初开。山下水出，迷雾笼罩。得此卦者，宜虚心求教，但不可反复多疑。',
    advice: '此时适合学习、求教、接受指导。保持谦逊孩童之心，则能化蒙昧为智慧。但求教须诚心，不可朝三暮四。'
  },
  { // 5. 水天需
    id: 5, name: '水天需', binary: '111010', upperBinary: '010', lowerBinary: '111',
    judgment: '需：有孚，光亨，贞吉。利涉大川。',
    lines: [
      { position: 1, label: '初九', text: '需于郊，利用恒，无咎。' },
      { position: 2, label: '九二', text: '需于沙，小有言，终吉。' },
      { position: 3, label: '九三', text: '需于泥，致寇至。' },
      { position: 4, label: '六四', text: '需于血，出自穴。' },
      { position: 5, label: '九五', text: '需于酒食，贞吉。' },
      { position: 6, label: '上六', text: '入于穴，有不速之客三人来，敬之终吉。' }
    ],
    interpretation: '需卦象征等待时机、需求满足。云上于天，待雨而落。得此卦者，时机未到，需耐心守候，涵养身心。',
    advice: '好事多磨，静待其变。当前不宜强求，应韬光养晦，积蓄力量。时机一到，自然水到渠成。保持信心。'
  },
  { // 6. 天水讼
    id: 6, name: '天水讼', binary: '010111', upperBinary: '111', lowerBinary: '010',
    judgment: '讼：有孚，窒惕，中吉，终凶。利见大人，不利涉大川。',
    lines: [
      { position: 1, label: '初六', text: '不永所事，小有言，终吉。' },
      { position: 2, label: '九二', text: '不克讼，归而逋，其邑人三百户，无眚。' },
      { position: 3, label: '六三', text: '食旧德，贞厉，终吉。或从王事，无成。' },
      { position: 4, label: '九四', text: '不克讼，复即命，渝安贞，吉。' },
      { position: 5, label: '九五', text: '讼，元吉。' },
      { position: 6, label: '上九', text: '或锡之鞶带，终朝三褫之。' }
    ],
    interpretation: '讼卦象征争讼纠纷、意见不合。天向上水向下，背道而驰。得此卦者，易有口舌之争，宜退一步海阔天空。',
    advice: '此时易与人发生争执。遇事多忍让，以和为贵。诉讼之事，适可而止，不宜纠缠到底。大事化小为上策。'
  },
  { // 7. 地水师
    id: 7, name: '地水师', binary: '010000', upperBinary: '000', lowerBinary: '010',
    judgment: '师：贞，丈人吉，无咎。',
    lines: [
      { position: 1, label: '初六', text: '师出以律，否臧凶。' },
      { position: 2, label: '九二', text: '在师中，吉无咎，王三锡命。' },
      { position: 3, label: '六三', text: '师或舆尸，凶。' },
      { position: 4, label: '六四', text: '师左次，无咎。' },
      { position: 5, label: '六五', text: '田有禽，利执言，无咎。长子帅师，弟子舆尸，贞凶。' },
      { position: 6, label: '上六', text: '大君有命，开国承家，小人勿用。' }
    ],
    interpretation: '师卦象征军队出征、统率众人。地中有水，聚众之象。得此卦者，面临集体行动或竞争之事，需有德高望重者引领。',
    advice: '当前需要组织和领导力。团队行动须纪律严明，用人须谨慎。适宜请有经验的长者指导，不可轻信小人。'
  },
  { // 8. 水地比
    id: 8, name: '水地比', binary: '000010', upperBinary: '010', lowerBinary: '000',
    judgment: '比：吉。原筮，元永贞，无咎。不宁方来，后夫凶。',
    lines: [
      { position: 1, label: '初六', text: '有孚比之，无咎。有孚盈缶，终来有它，吉。' },
      { position: 2, label: '六二', text: '比之自内，贞吉。' },
      { position: 3, label: '六三', text: '比之匪人。' },
      { position: 4, label: '六四', text: '外比之，贞吉。' },
      { position: 5, label: '九五', text: '显比，王用三驱，失前禽。邑人不诫，吉。' },
      { position: 6, label: '上六', text: '比之无首，凶。' }
    ],
    interpretation: '比卦象征亲附团结、和睦相处。水附于地，相亲无间。得此卦者，人际关系和睦，宜结交良友，寻求合作。',
    advice: '当前人际运势良好。适合团队合作、结交盟友。真诚待人，自然有人来附。但择友须谨慎，亲近贤德之人。'
  },
  { // 9. 风天小畜
    id: 9, name: '风天小畜', binary: '111011', upperBinary: '011', lowerBinary: '111',
    judgment: '小畜：亨。密云不雨，自我西郊。',
    lines: [
      { position: 1, label: '初九', text: '复自道，何其咎，吉。' },
      { position: 2, label: '九二', text: '牵复，吉。' },
      { position: 3, label: '九三', text: '舆说辐，夫妻反目。' },
      { position: 4, label: '六四', text: '有孚，血去惕出，无咎。' },
      { position: 5, label: '九五', text: '有孚挛如，富以其邻。' },
      { position: 6, label: '上九', text: '既雨既处，尚德载，妇贞厉。月几望，君子征凶。' }
    ],
    interpretation: '小畜卦象征小有积蓄、蓄势待发。风行天上，密云不雨。得此卦者，力量尚在积累，成功还需等待，不可急于求成。',
    advice: '当前处于积累阶段，小有成就但未到大成之时。继续耐心耕耘，时机尚未成熟。如同乌云已聚，雨迟早会下。'
  },
  { // 10. 天泽履
    id: 10, name: '天泽履', binary: '110111', upperBinary: '111', lowerBinary: '110',
    judgment: '履：履虎尾，不咥人，亨。',
    lines: [
      { position: 1, label: '初九', text: '素履，往无咎。' },
      { position: 2, label: '九二', text: '履道坦坦，幽人贞吉。' },
      { position: 3, label: '六三', text: '眇能视，跛能履，履虎尾，咥人凶。武人为于大君。' },
      { position: 4, label: '九四', text: '履虎尾，愬愬终吉。' },
      { position: 5, label: '九五', text: '夬履，贞厉。' },
      { position: 6, label: '上九', text: '视履考祥，其旋元吉。' }
    ],
    interpretation: '履卦象征如履薄冰、谨慎行事。天在上泽在下，各安其位。得此卦者，处境微妙，需言行谨慎，循规蹈矩。',
    advice: '小心驶得万年船。当前须如履虎尾般谨慎，一言一行不可逾矩。遵守规则，按部就班，则虽有风险亦可化险为夷。'
  },
  { // 11. 地天泰
    id: 11, name: '地天泰', binary: '111000', upperBinary: '000', lowerBinary: '111',
    judgment: '泰：小往大来，吉亨。',
    lines: [
      { position: 1, label: '初九', text: '拔茅茹，以其汇，征吉。' },
      { position: 2, label: '九二', text: '包荒，用冯河，不遐遗，朋亡，得尚于中行。' },
      { position: 3, label: '九三', text: '无平不陂，无往不复，艰贞无咎。勿恤其孚，于食有福。' },
      { position: 4, label: '六四', text: '翩翩，不富以其邻，不戒以孚。' },
      { position: 5, label: '六五', text: '帝乙归妹，以祉元吉。' },
      { position: 6, label: '上六', text: '城复于隍，勿用师，自邑告命，贞吝。' }
    ],
    interpretation: '泰卦象征通泰安顺、天地交合。地在天上，阴阳交融。得此卦者，万事亨通，上下和睦，是上佳之卦。',
    advice: '好运当头！此时万事顺遂，天地交泰。事业、财运、人际关系皆在上升期。但要居安思危，泰极则否来。'
  },
  { // 12. 天地否
    id: 12, name: '天地否', binary: '000111', upperBinary: '111', lowerBinary: '000',
    judgment: '否：否之匪人，不利君子贞，大往小来。',
    lines: [
      { position: 1, label: '初六', text: '拔茅茹，以其汇，贞吉亨。' },
      { position: 2, label: '六二', text: '包承，小人吉，大人否亨。' },
      { position: 3, label: '六三', text: '包羞。' },
      { position: 4, label: '九四', text: '有命无咎，畴离祉。' },
      { position: 5, label: '九五', text: '休否，大人吉。其亡其亡，系于苞桑。' },
      { position: 6, label: '上九', text: '倾否，先否后喜。' }
    ],
    interpretation: '否卦象征闭塞不通、天地不交。天在上地在下，各归其位而不相往来。得此卦者，运势受阻，小人当道。',
    advice: '此时宜韬光养晦，不可强出头。小人得势之时，君子当隐忍待机。否极则泰来，黑暗终将过去。坚守正道即可。'
  },
  { // 13. 天火同人
    id: 13, name: '天火同人', binary: '101111', upperBinary: '111', lowerBinary: '101',
    judgment: '同人：同人于野，亨。利涉大川，利君子贞。',
    lines: [
      { position: 1, label: '初九', text: '同人于门，无咎。' },
      { position: 2, label: '六二', text: '同人于宗，吝。' },
      { position: 3, label: '九三', text: '伏戎于莽，升其高陵，三岁不兴。' },
      { position: 4, label: '九四', text: '乘其墉，弗克攻，吉。' },
      { position: 5, label: '九五', text: '同人先号咷而后笑，大师克相遇。' },
      { position: 6, label: '上九', text: '同人于郊，无悔。' }
    ],
    interpretation: '同人卦象征志同道合、团结协作。天火同明，光耀四方。得此卦者，宜结交志同道合之士，同心协力。',
    advice: '寻找志趣相投的伙伴。单打独斗不如齐心协力。合作共赢是当前最佳策略。以诚待人，自然能聚拢人心。'
  },
  { // 14. 火天大有
    id: 14, name: '火天大有', binary: '111101', upperBinary: '101', lowerBinary: '111',
    judgment: '大有：元亨。',
    lines: [
      { position: 1, label: '初九', text: '无交害，匪咎，艰则无咎。' },
      { position: 2, label: '九二', text: '大车以载，有攸往，无咎。' },
      { position: 3, label: '九三', text: '公用亨于天子，小人弗克。' },
      { position: 4, label: '九四', text: '匪其彭，无咎。' },
      { position: 5, label: '六五', text: '厥孚交如，威如，吉。' },
      { position: 6, label: '上九', text: '自天佑之，吉无不利。' }
    ],
    interpretation: '大有卦象征丰收富有、大获所有。火在天上，光芒普照。得此卦者，运势极盛，万物丰收，心想事成。',
    advice: '丰收之时，大吉大利！事业财富皆在高峰。但富而有德，满而不溢，方为长久之道。分享福报，更增福泽。'
  },
  { // 15. 地山谦
    id: 15, name: '地山谦', binary: '001000', upperBinary: '000', lowerBinary: '001',
    judgment: '谦：亨，君子有终。',
    lines: [
      { position: 1, label: '初六', text: '谦谦君子，用涉大川，吉。' },
      { position: 2, label: '六二', text: '鸣谦，贞吉。' },
      { position: 3, label: '九三', text: '劳谦，君子有终，吉。' },
      { position: 4, label: '六四', text: '无不利，撝谦。' },
      { position: 5, label: '六五', text: '不富以其邻，利用侵伐，无不利。' },
      { position: 6, label: '上六', text: '鸣谦，利用行师，征邑国。' }
    ],
    interpretation: '谦卦象征谦虚退让、卑以自牧。山在地下，高大而自隐。得此卦者，宜虚心低调，谦逊处世，必有善终。',
    advice: '满招损，谦受益。此时宜放低身段，虚心待人。不争不抢，反而能获得更多。保持谦逊的态度，万事亨通。'
  },
  { // 16. 雷地豫
    id: 16, name: '雷地豫', binary: '000100', upperBinary: '100', lowerBinary: '000',
    judgment: '豫：利建侯行师。',
    lines: [
      { position: 1, label: '初六', text: '鸣豫，凶。' },
      { position: 2, label: '六二', text: '介于石，不终日，贞吉。' },
      { position: 3, label: '六三', text: '盱豫悔，迟有悔。' },
      { position: 4, label: '九四', text: '由豫，大有得，勿疑朋盍簪。' },
      { position: 5, label: '六五', text: '贞疾，恒不死。' },
      { position: 6, label: '上六', text: '冥豫，成有渝，无咎。' }
    ],
    interpretation: '豫卦象征愉悦安乐、顺势而动。雷出地奋，万物欣悦。得此卦者，心情舒畅，宜顺势而行，但不可耽于逸乐。',
    advice: '当前心情愉悦，万事顺意。适合开创事业、积极行动。但要警惕乐极生悲，保持清醒。快乐固然好，不可过度沉溺。'
  },
  { // 17. 泽雷随
    id: 17, name: '泽雷随', binary: '100110', upperBinary: '110', lowerBinary: '100',
    judgment: '随：元亨利贞，无咎。',
    lines: [
      { position: 1, label: '初九', text: '官有渝，贞吉。出门交有功。' },
      { position: 2, label: '六二', text: '系小子，失丈夫。' },
      { position: 3, label: '六三', text: '系丈夫，失小子。随有求得，利居贞。' },
      { position: 4, label: '九四', text: '随有获，贞凶。有孚在道，以明，何咎。' },
      { position: 5, label: '九五', text: '孚于嘉，吉。' },
      { position: 6, label: '上六', text: '拘系之，乃从维之，王用亨于西山。' }
    ],
    interpretation: '随卦象征随从顺应、灵活变通。泽中有雷，随势而动。得此卦者，宜顺势而为，随机应变，不可固执己见。',
    advice: '随遇而安，灵活应变。此时不宜固执己见，应顺势而为，追随大势。跟对人、做对事，自然有好的结果。'
  },
  { // 18. 山风蛊
    id: 18, name: '山风蛊', binary: '011001', upperBinary: '001', lowerBinary: '011',
    judgment: '蛊：元亨，利涉大川。先甲三日，后甲三日。',
    lines: [
      { position: 1, label: '初六', text: '干父之蛊，有子，考无咎，厉终吉。' },
      { position: 2, label: '九二', text: '干母之蛊，不可贞。' },
      { position: 3, label: '九三', text: '干父之蛊，小有悔，无大咎。' },
      { position: 4, label: '六四', text: '裕父之蛊，往见吝。' },
      { position: 5, label: '六五', text: '干父之蛊，用誉。' },
      { position: 6, label: '上九', text: '不事王侯，高尚其事。' }
    ],
    interpretation: '蛊卦象征整治腐败、拨乱反正。山风受阻，积弊成蛊。得此卦者，面临旧有问题浮现，需下决心整顿，除旧布新。',
    advice: '是时候清理旧账了。积压的问题需要正面解决，不可回避。勇于面对历史遗留问题，将腐坏之处整治一新，方能轻装上阵。'
  },
  { // 19. 地泽临
    id: 19, name: '地泽临', binary: '110000', upperBinary: '000', lowerBinary: '110',
    judgment: '临：元亨利贞。至于八月有凶。',
    lines: [
      { position: 1, label: '初九', text: '咸临，贞吉。' },
      { position: 2, label: '九二', text: '咸临，吉无不利。' },
      { position: 3, label: '六三', text: '甘临，无攸利。既忧之，无咎。' },
      { position: 4, label: '六四', text: '至临，无咎。' },
      { position: 5, label: '六五', text: '知临，大君之宜，吉。' },
      { position: 6, label: '上六', text: '敦临，吉无咎。' }
    ],
    interpretation: '临卦象征亲临督导、居高临下。地临泽上，俯察万物。得此卦者，宜亲自参与，以身作则，但需防盛极而衰。',
    advice: '亲自出马，事必躬亲。当前宜主动参与、直接管理。好运虽在，但要警惕物极必反，凡事留有余地。'
  },
  { // 20. 风地观
    id: 20, name: '风地观', binary: '000011', upperBinary: '011', lowerBinary: '000',
    judgment: '观：盥而不荐，有孚颙若。',
    lines: [
      { position: 1, label: '初六', text: '童观，小人无咎，君子吝。' },
      { position: 2, label: '六二', text: '窥观，利女贞。' },
      { position: 3, label: '六三', text: '观我生，进退。' },
      { position: 4, label: '六四', text: '观国之光，利用宾于王。' },
      { position: 5, label: '九五', text: '观我生，君子无咎。' },
      { position: 6, label: '上九', text: '观其生，君子无咎。' }
    ],
    interpretation: '观卦象征观察审视、静观其变。风行地上，遍览无余。得此卦者，宜冷静观察，深思熟虑后再做决策。',
    advice: '多看少动，静观其变。此时不宜贸然行动，先观察清楚形势再做决定。以旁观者的视角审视自己和环境，将大有收获。'
  },
  { // 21. 火雷噬嗑
    id: 21, name: '火雷噬嗑', binary: '100101', upperBinary: '101', lowerBinary: '100',
    judgment: '噬嗑：亨。利用狱。',
    lines: [
      { position: 1, label: '初九', text: '屦校灭趾，无咎。' },
      { position: 2, label: '六二', text: '噬肤灭鼻，无咎。' },
      { position: 3, label: '六三', text: '噬腊肉，遇毒，小吝无咎。' },
      { position: 4, label: '九四', text: '噬干胏，得金矢，利艰贞，吉。' },
      { position: 5, label: '六五', text: '噬干肉，得黄金，贞厉无咎。' },
      { position: 6, label: '上九', text: '何校灭耳，凶。' }
    ],
    interpretation: '噬嗑卦象征咬合决断、明断是非。雷电交加，威明并用。得此卦者，面临需要决断之事，宜果断处理，明辨是非。',
    advice: '当断则断，不受其乱。面临阻碍或纠纷时，须像咬碎硬物一般，坚决果断。必要时可借助法律或权威力量解决。'
  },
  { // 22. 山火贲
    id: 22, name: '山火贲', binary: '101001', upperBinary: '001', lowerBinary: '101',
    judgment: '贲：亨。小利有攸往。',
    lines: [
      { position: 1, label: '初九', text: '贲其趾，舍车而徒。' },
      { position: 2, label: '六二', text: '贲其须。' },
      { position: 3, label: '九三', text: '贲如濡如，永贞吉。' },
      { position: 4, label: '六四', text: '贲如皤如，白马翰如，匪寇婚媾。' },
      { position: 5, label: '六五', text: '贲于丘园，束帛戋戋，吝，终吉。' },
      { position: 6, label: '上九', text: '白贲，无咎。' }
    ],
    interpretation: '贲卦象征文饰美化、外在修饰。山下有火，光映其表。得此卦者，适宜包装形象、美化外表，但不应舍本逐末。',
    advice: '适度的包装和修饰是有益的。当前适合改善外在形象、完善作品呈现。但切记：内容重于形式，不可本末倒置。'
  },
  { // 23. 山地剥
    id: 23, name: '山地剥', binary: '000001', upperBinary: '001', lowerBinary: '000',
    judgment: '剥：不利有攸往。',
    lines: [
      { position: 1, label: '初六', text: '剥床以足，蔑贞凶。' },
      { position: 2, label: '六二', text: '剥床以辨，蔑贞凶。' },
      { position: 3, label: '六三', text: '剥之，无咎。' },
      { position: 4, label: '六四', text: '剥床以肤，凶。' },
      { position: 5, label: '六五', text: '贯鱼，以宫人宠，无不利。' },
      { position: 6, label: '上九', text: '硕果不食，君子得舆，小人剥庐。' }
    ],
    interpretation: '剥卦象征剥落衰败、阴盛阳衰。山附于地，崩落倾颓。得此卦者，运势下行，根基不稳，宜守不宜攻。',
    advice: '当前运势不佳，诸事不宜。如同墙皮剥落，根基在动摇。宜退守自保，不可冒进。耐心等待这波低潮过去。'
  },
  { // 24. 地雷复
    id: 24, name: '地雷复', binary: '100000', upperBinary: '000', lowerBinary: '100',
    judgment: '复：亨。出入无疾，朋来无咎。反复其道，七日来复，利有攸往。',
    lines: [
      { position: 1, label: '初九', text: '不远复，无祗悔，元吉。' },
      { position: 2, label: '六二', text: '休复，吉。' },
      { position: 3, label: '六三', text: '频复，厉无咎。' },
      { position: 4, label: '六四', text: '中行独复。' },
      { position: 5, label: '六五', text: '敦复，无悔。' },
      { position: 6, label: '上六', text: '迷复，凶，有灾眚。用行师，终有大败。' }
    ],
    interpretation: '复卦象征一阳来复、万象更新。雷在地下，阳气萌动。得此卦者，好运回归，否极泰来，万物复苏。',
    advice: '冬天过去，春天到来！运势正在好转，一切都在恢复之中。迷途知返，回归正道，好运自来。抓住复苏的机会。'
  },
  { // 25. 天雷无妄
    id: 25, name: '天雷无妄', binary: '100111', upperBinary: '111', lowerBinary: '100',
    judgment: '无妄：元亨利贞。其匪正有眚，不利有攸往。',
    lines: [
      { position: 1, label: '初九', text: '无妄，往吉。' },
      { position: 2, label: '六二', text: '不耕获，不菑畲，则利有攸往。' },
      { position: 3, label: '六三', text: '无妄之灾，或系之牛，行人之得，邑人之灾。' },
      { position: 4, label: '九四', text: '可贞，无咎。' },
      { position: 5, label: '九五', text: '无妄之疾，勿药有喜。' },
      { position: 6, label: '上九', text: '无妄，行有眚，无攸利。' }
    ],
    interpretation: '无妄卦象征真实无妄、不存侥幸。天下雷行，真实不虚。得此卦者，宜真诚老实，不可投机取巧，守正得吉。',
    advice: '诚实是最好的策略。不贪意外之财，不做非分之想。脚踏实地、实事求是，反而能得到最好的结果。警惕无妄之灾。'
  },
  { // 26. 山天大畜
    id: 26, name: '山天大畜', binary: '111001', upperBinary: '001', lowerBinary: '111',
    judgment: '大畜：利贞，不家食吉，利涉大川。',
    lines: [
      { position: 1, label: '初九', text: '有厉，利已。' },
      { position: 2, label: '九二', text: '舆说輹。' },
      { position: 3, label: '九三', text: '良马逐，利艰贞。曰闲舆卫，利有攸往。' },
      { position: 4, label: '六四', text: '童牛之牿，元吉。' },
      { position: 5, label: '六五', text: '豮豕之牙，吉。' },
      { position: 6, label: '上九', text: '何天之衢，亨。' }
    ],
    interpretation: '大畜卦象征大有积蓄、厚积薄发。天在山中，蕴藏巨大能量。得此卦者，实力雄厚，适合韬光养晦，积蓄力量。',
    advice: '大器晚成，厚积薄发。当前的重点是积累——积累知识、财富、人脉。不要急于表现，把根基打牢，日后自然一飞冲天。'
  },
  { // 27. 山雷颐
    id: 27, name: '山雷颐', binary: '100001', upperBinary: '001', lowerBinary: '100',
    judgment: '颐：贞吉。观颐，自求口实。',
    lines: [
      { position: 1, label: '初九', text: '舍尔灵龟，观我朵颐，凶。' },
      { position: 2, label: '六二', text: '颠颐，拂经于丘颐，征凶。' },
      { position: 3, label: '六三', text: '拂颐，贞凶，十年勿用，无攸利。' },
      { position: 4, label: '六四', text: '颠颐，吉。虎视眈眈，其欲逐逐，无咎。' },
      { position: 5, label: '六五', text: '拂经，居贞吉，不可涉大川。' },
      { position: 6, label: '上九', text: '由颐，厉吉，利涉大川。' }
    ],
    interpretation: '颐卦象征颐养天年、滋养身心。山下有雷，万物得养。得此卦者，宜关注养生修养、自食其力。',
    advice: '自己动手，丰衣足食。关注饮食健康，滋养身心。说话注意分寸（颐亦为口），慎言慎行。养精蓄锐正当其时。'
  },
  { // 28. 泽风大过
    id: 28, name: '泽风大过', binary: '011110', upperBinary: '110', lowerBinary: '011',
    judgment: '大过：栋桡，利有攸往，亨。',
    lines: [
      { position: 1, label: '初六', text: '藉用白茅，无咎。' },
      { position: 2, label: '九二', text: '枯杨生稊，老夫得其女妻，无不利。' },
      { position: 3, label: '九三', text: '栋桡，凶。' },
      { position: 4, label: '九四', text: '栋隆，吉。有它吝。' },
      { position: 5, label: '九五', text: '枯杨生华，老妇得其士夫，无咎无誉。' },
      { position: 6, label: '上六', text: '过涉灭顶，凶，无咎。' }
    ],
    interpretation: '大过卦象征大为过甚、打破常规。泽灭木舟，过犹不及。得此卦者，事态超常，需非常手段应对，但须把握分寸。',
    advice: '现在可能需要打破常规。事情已经超出了正常范围，常规手段难以应对。但注意不要矫枉过正，过了头反而更糟。守住中道。'
  },
  { // 29. 坎为水
    id: 29, name: '坎为水', binary: '010010', upperBinary: '010', lowerBinary: '010',
    judgment: '习坎：有孚，维心亨，行有尚。',
    lines: [
      { position: 1, label: '初六', text: '习坎，入于坎窞，凶。' },
      { position: 2, label: '九二', text: '坎有险，求小得。' },
      { position: 3, label: '六三', text: '来之坎坎，险且枕。入于坎窞，勿用。' },
      { position: 4, label: '六四', text: '樽酒簋贰，用缶，纳约自牖，终无咎。' },
      { position: 5, label: '九五', text: '坎不盈，祗既平，无咎。' },
      { position: 6, label: '上六', text: '系用徽纆，置于丛棘，三岁不得，凶。' }
    ],
    interpretation: '坎卦象征重重险阻、如涉深水。两水相叠，险上加险。得此卦者，身处逆境，但心诚则灵，坚守信念可渡难关。',
    advice: '当前身处险境，如涉深水。越是困难越要守住内心的光明。步步为营，小步前进也能走出困境。保持诚信和勇气。'
  },
  { // 30. 离为火
    id: 30, name: '离为火', binary: '101101', upperBinary: '101', lowerBinary: '101',
    judgment: '离：利贞，亨。畜牝牛，吉。',
    lines: [
      { position: 1, label: '初九', text: '履错然，敬之无咎。' },
      { position: 2, label: '六二', text: '黄离，元吉。' },
      { position: 3, label: '九三', text: '日昃之离，不鼓缶而歌，则大耋之嗟，凶。' },
      { position: 4, label: '九四', text: '突如其来如，焚如，死如，弃如。' },
      { position: 5, label: '六五', text: '出涕沱若，戚嗟若，吉。' },
      { position: 6, label: '上九', text: '王用出征，有嘉折首，获匪其丑，无咎。' }
    ],
    interpretation: '离卦象征光明依附、柔和中正。两火相映，光明灿烂。得此卦者，宜依附正道、柔和处世，光明在前。',
    advice: '光明在前，但要有所依附。如火焰需要附着在燃料上才能燃烧，你需要找到可以依托的平台或贵人。柔顺处世，自然光明。'
  },
  { // 31. 泽山咸
    id: 31, name: '泽山咸', binary: '001110', upperBinary: '110', lowerBinary: '001',
    judgment: '咸：亨，利贞，取女吉。',
    lines: [
      { position: 1, label: '初六', text: '咸其拇。' },
      { position: 2, label: '六二', text: '咸其腓，凶，居吉。' },
      { position: 3, label: '九三', text: '咸其股，执其随，往吝。' },
      { position: 4, label: '九四', text: '贞吉悔亡，憧憧往来，朋从尔思。' },
      { position: 5, label: '九五', text: '咸其脢，无悔。' },
      { position: 6, label: '上六', text: '咸其辅颊舌。' }
    ],
    interpretation: '咸卦象征感应沟通、男女相悦。山泽通气，相互感应。得此卦者，人际关系融洽，感情和合，宜沟通交流。',
    advice: '心有灵犀一点通。这是人际和谐的好卦，尤其利于感情和合作。敞开心扉，真诚沟通，自然能达成默契。'
  },
  { // 32. 雷风恒
    id: 32, name: '雷风恒', binary: '011100', upperBinary: '100', lowerBinary: '011',
    judgment: '恒：亨，无咎，利贞，利有攸往。',
    lines: [
      { position: 1, label: '初六', text: '浚恒，贞凶，无攸利。' },
      { position: 2, label: '九二', text: '悔亡。' },
      { position: 3, label: '九三', text: '不恒其德，或承之羞，贞吝。' },
      { position: 4, label: '九四', text: '田无禽。' },
      { position: 5, label: '六五', text: '恒其德，贞。妇人吉，夫子凶。' },
      { position: 6, label: '上六', text: '振恒，凶。' }
    ],
    interpretation: '恒卦象征持之以恒、长久不变。雷风相随，恒久不息。得此卦者，宜坚守正道、持之以恒，不可三心二意。',
    advice: '坚持就是胜利。选定方向后就要持之以恒，不可半途而废。恒久的努力终将得到回报。但也要注意灵活变通，不可僵化。'
  },
  { // 33. 天山遁
    id: 33, name: '天山遁', binary: '001111', upperBinary: '111', lowerBinary: '001',
    judgment: '遁：亨，小利贞。',
    lines: [
      { position: 1, label: '初六', text: '遁尾，厉，勿用有攸往。' },
      { position: 2, label: '六二', text: '执之用黄牛之革，莫之胜说。' },
      { position: 3, label: '九三', text: '系遁，有疾厉，畜臣妾吉。' },
      { position: 4, label: '九四', text: '好遁，君子吉，小人否。' },
      { position: 5, label: '九五', text: '嘉遁，贞吉。' },
      { position: 6, label: '上九', text: '肥遁，无不利。' }
    ],
    interpretation: '遁卦象征退避隐遁、急流勇退。山在天下，隐而不显。得此卦者，局势不利，宜暂时退让，明哲保身。',
    advice: '退一步海阔天空。此时不宜硬碰硬，以退为进是明智之举。暂时隐退并非放弃，而是保存实力，等待更合适的时机。'
  },
  { // 34. 雷天大壮
    id: 34, name: '雷天大壮', binary: '111100', upperBinary: '100', lowerBinary: '111',
    judgment: '大壮：利贞。',
    lines: [
      { position: 1, label: '初九', text: '壮于趾，征凶，有孚。' },
      { position: 2, label: '九二', text: '贞吉。' },
      { position: 3, label: '九三', text: '小人用壮，君子用罔，贞厉。羝羊触藩，羸其角。' },
      { position: 4, label: '九四', text: '贞吉悔亡，藩决不羸，壮于大舆之輹。' },
      { position: 5, label: '六五', text: '丧羊于易，无悔。' },
      { position: 6, label: '上六', text: '羝羊触藩，不能退，不能遂，无攸利，艰则吉。' }
    ],
    interpretation: '大壮卦象征刚强壮盛、力量强大。雷在天上，声势浩大。得此卦者，精力充沛，实力强盛，但不可恃强凌弱。',
    advice: '力量在手，但要善用。当前的你处于强势地位，但切记以力服人不如以理服人。强盛之时更需守住正道，否则物极必反。'
  },
  { // 35. 火地晋
    id: 35, name: '火地晋', binary: '000101', upperBinary: '101', lowerBinary: '000',
    judgment: '晋：康侯用锡马蕃庶，昼日三接。',
    lines: [
      { position: 1, label: '初六', text: '晋如摧如，贞吉。罔孚，裕无咎。' },
      { position: 2, label: '六二', text: '晋如愁如，贞吉。受兹介福，于其王母。' },
      { position: 3, label: '六三', text: '众允，悔亡。' },
      { position: 4, label: '九四', text: '晋如鼫鼠，贞厉。' },
      { position: 5, label: '六五', text: '悔亡，失得勿恤，往吉无不利。' },
      { position: 6, label: '上九', text: '晋其角，维用伐邑，厉吉无咎，贞吝。' }
    ],
    interpretation: '晋卦象征前进上升、旭日东升。火出地上，光明普照。得此卦者，事业蒸蒸日上，前途光明，步步高升。',
    advice: '前程似锦，步步高升！事业学业皆在上升期，如日出东方，不可阻挡。积极进取，光明就在前方。保持谦虚，继续努力。'
  },
  { // 36. 地火明夷
    id: 36, name: '地火明夷', binary: '101000', upperBinary: '000', lowerBinary: '101',
    judgment: '明夷：利艰贞。',
    lines: [
      { position: 1, label: '初九', text: '明夷于飞，垂其翼。君子于行，三日不食，有攸往，主人有言。' },
      { position: 2, label: '六二', text: '明夷，夷于左股，用拯马壮，吉。' },
      { position: 3, label: '九三', text: '明夷于南狩，得其大首，不可疾贞。' },
      { position: 4, label: '六四', text: '入于左腹，获明夷之心，于出门庭。' },
      { position: 5, label: '六五', text: '箕子之明夷，利贞。' },
      { position: 6, label: '上六', text: '不明晦，初登于天，后入于地。' }
    ],
    interpretation: '明夷卦象征光明受损、陷入黑暗。火在地下，光芒被掩。得此卦者，处境艰难，才华被压抑，需隐忍待时。',
    advice: '黑暗时刻，光明被遮蔽。此时才华难以施展，宜韬光养晦，忍耐克制。即使不被理解也要守住内心的光明。等待黎明。'
  },
  { // 37. 风火家人
    id: 37, name: '风火家人', binary: '101011', upperBinary: '011', lowerBinary: '101',
    judgment: '家人：利女贞。',
    lines: [
      { position: 1, label: '初九', text: '闲有家，悔亡。' },
      { position: 2, label: '六二', text: '无攸遂，在中馈，贞吉。' },
      { position: 3, label: '九三', text: '家人嗃嗃，悔厉吉。妇子嘻嘻，终吝。' },
      { position: 4, label: '六四', text: '富家，大吉。' },
      { position: 5, label: '九五', text: '王假有家，勿恤，吉。' },
      { position: 6, label: '上九', text: '有孚威如，终吉。' }
    ],
    interpretation: '家人卦象征家庭和睦、各司其职。风自火出，家道兴旺。得此卦者，家庭、团队内部事务顺利，宜重家齐内。',
    advice: '家和万事兴。当前应多关注家庭、内部事务。严格而温暖的家风是幸福的基石。先把内部安顿好，再图外事。'
  },
  { // 38. 火泽睽
    id: 38, name: '火泽睽', binary: '110101', upperBinary: '101', lowerBinary: '110',
    judgment: '睽：小事吉。',
    lines: [
      { position: 1, label: '初九', text: '悔亡，丧马勿逐，自复。见恶人无咎。' },
      { position: 2, label: '九二', text: '遇主于巷，无咎。' },
      { position: 3, label: '六三', text: '见舆曳，其牛掣，其人天且劓，无初有终。' },
      { position: 4, label: '九四', text: '睽孤，遇元夫，交孚，厉无咎。' },
      { position: 5, label: '六五', text: '悔亡，厥宗噬肤，往何咎。' },
      { position: 6, label: '上九', text: '睽孤，见豕负涂，载鬼一车，先张之弧，后说之弧，匪寇婚媾，往遇雨则吉。' }
    ],
    interpretation: '睽卦象征乖离分歧、求同存异。火向上泽向下，背道而驰。得此卦者，易与人意见不合，须在小事上求共识。',
    advice: '大事有分歧，小事可合作。当前的矛盾不必强求统一，可以在小处寻找共识。以柔克刚，求同存异是最佳策略。'
  },
  { // 39. 水山蹇
    id: 39, name: '水山蹇', binary: '001010', upperBinary: '010', lowerBinary: '001',
    judgment: '蹇：利西南，不利东北。利见大人，贞吉。',
    lines: [
      { position: 1, label: '初六', text: '往蹇，来誉。' },
      { position: 2, label: '六二', text: '王臣蹇蹇，匪躬之故。' },
      { position: 3, label: '九三', text: '往蹇来反。' },
      { position: 4, label: '六四', text: '往蹇来连。' },
      { position: 5, label: '九五', text: '大蹇朋来。' },
      { position: 6, label: '上六', text: '往蹇来硕，吉。利见大人。' }
    ],
    interpretation: '蹇卦象征艰难险阻、举步维艰。山上有水，路更难行。得此卦者，前行困难重重，宜停下来反省，寻求帮助。',
    advice: '前路艰难，不必硬闯。遇到阻碍时，退一步思考反而是明智之举。寻找贵人帮助，调整方向，难关终将度过。'
  },
  { // 40. 雷水解
    id: 40, name: '雷水解', binary: '010100', upperBinary: '100', lowerBinary: '010',
    judgment: '解：利西南，无所往，其来复吉。有攸往，夙吉。',
    lines: [
      { position: 1, label: '初六', text: '无咎。' },
      { position: 2, label: '九二', text: '田获三狐，得黄矢，贞吉。' },
      { position: 3, label: '六三', text: '负且乘，致寇至，贞吝。' },
      { position: 4, label: '九四', text: '解而拇，朋至斯孚。' },
      { position: 5, label: '六五', text: '君子维有解，吉。有孚于小人。' },
      { position: 6, label: '上六', text: '公用射隼于高墉之上，获之，无不利。' }
    ],
    interpretation: '解卦象征解除困难、春雷解冻。雷雨交作，万物舒解。得此卦者，困难即将解除，问题得到解决，万事舒展。',
    advice: '久旱逢甘霖，困难终将化解。之前的阻碍正在松动，形势开始好转。迅速行动，抓住时机解决问题。宽以待人。'
  },
  { // 41. 山泽损
    id: 41, name: '山泽损', binary: '110001', upperBinary: '001', lowerBinary: '110',
    judgment: '损：有孚，元吉，无咎，可贞，利有攸往。曷之用，二簋可用享。',
    lines: [
      { position: 1, label: '初九', text: '已事遄往，无咎，酌损之。' },
      { position: 2, label: '九二', text: '利贞，征凶，弗损益之。' },
      { position: 3, label: '六三', text: '三人行，则损一人。一人行，则得其友。' },
      { position: 4, label: '六四', text: '损其疾，使遄有喜，无咎。' },
      { position: 5, label: '六五', text: '或益之十朋之龟，弗克违，元吉。' },
      { position: 6, label: '上九', text: '弗损益之，无咎，贞吉，利有攸往，得臣无家。' }
    ],
    interpretation: '损卦象征减损节制、损下益上。山压泽上，有损有益。得此卦者，宜简化生活、减少欲望，有时损失即是得到。',
    advice: '减损也是一种智慧。少一些欲望和负担，反而能走得更远。克制自己，去掉多余的东西。损己利人，终将得到回报。'
  },
  { // 42. 风雷益
    id: 42, name: '风雷益', binary: '100011', upperBinary: '011', lowerBinary: '100',
    judgment: '益：利有攸往，利涉大川。',
    lines: [
      { position: 1, label: '初九', text: '利用为大作，元吉，无咎。' },
      { position: 2, label: '六二', text: '或益之十朋之龟，弗克违，永贞吉。王用享于帝，吉。' },
      { position: 3, label: '六三', text: '益之用凶事，无咎。有孚中行，告公用圭。' },
      { position: 4, label: '六四', text: '中行，告公从，利用为依迁国。' },
      { position: 5, label: '九五', text: '有孚惠心，勿问元吉。有孚惠我德。' },
      { position: 6, label: '上九', text: '莫益之，或击之，立心勿恒，凶。' }
    ],
    interpretation: '益卦象征增益利益、助人为乐。风雷相助，相得益彰。得此卦者，运势增益，适合助人利他，自己也会得到回报。',
    advice: '帮助他人就是帮助自己。当前适合慷慨解囊、助人为乐。看到别人的需要并施以援手，你的运势也会因此增长。'
  },
  { // 43. 泽天夬
    id: 43, name: '泽天夬', binary: '111110', upperBinary: '110', lowerBinary: '111',
    judgment: '夬：扬于王庭，孚号有厉。告自邑，不利即戎，利有攸往。',
    lines: [
      { position: 1, label: '初九', text: '壮于前趾，往不胜为咎。' },
      { position: 2, label: '九二', text: '惕号，莫夜有戎，勿恤。' },
      { position: 3, label: '九三', text: '壮于頄，有凶。君子夬夬，独行遇雨，若濡有愠，无咎。' },
      { position: 4, label: '九四', text: '臀无肤，其行次且。牵羊悔亡，闻言不信。' },
      { position: 5, label: '九五', text: '苋陆夬夬，中行无咎。' },
      { position: 6, label: '上六', text: '无号，终有凶。' }
    ],
    interpretation: '夬卦象征决断去除、果敢裁决。泽在天上，决而泻之。得此卦者，面临必须决断之事，宜果断行事，去除小人。',
    advice: '当断不断，反受其乱。此时需要果断做出决定。对于不良之人或事，要坚决割舍。但要光明正大地做，不可暗中行事。'
  },
  { // 44. 天风姤
    id: 44, name: '天风姤', binary: '011111', upperBinary: '111', lowerBinary: '011',
    judgment: '姤：女壮，勿用取女。',
    lines: [
      { position: 1, label: '初六', text: '系于金柅，贞吉。有攸往，见凶。羸豕孚蹢躅。' },
      { position: 2, label: '九二', text: '包有鱼，无咎，不利宾。' },
      { position: 3, label: '九三', text: '臀无肤，其行次且，厉，无大咎。' },
      { position: 4, label: '九四', text: '包无鱼，起凶。' },
      { position: 5, label: '九五', text: '以杞包瓜，含章，有陨自天。' },
      { position: 6, label: '上九', text: '姤其角，吝，无咎。' }
    ],
    interpretation: '姤卦象征不期而遇、邂逅相逢。天下有风，相遇万物。得此卦者，将有意外之遇，但一阴遇五阳，须防不正之缘。',
    advice: '意外的相遇即将发生。可能是机遇，也可能是考验。保持警觉，分辨善恶。对于突如其来的缘分，谨慎对待。'
  },
  { // 45. 泽地萃
    id: 45, name: '泽地萃', binary: '000110', upperBinary: '110', lowerBinary: '000',
    judgment: '萃：亨。王假有庙，利见大人，亨，利贞。用大牲吉，利有攸往。',
    lines: [
      { position: 1, label: '初六', text: '有孚不终，乃乱乃萃，若号，一握为笑，勿恤，往无咎。' },
      { position: 2, label: '六二', text: '引吉，无咎，孚乃利用禴。' },
      { position: 3, label: '六三', text: '萃如嗟如，无攸利，往无咎，小吝。' },
      { position: 4, label: '九四', text: '大吉无咎。' },
      { position: 5, label: '九五', text: '萃有位，无咎。匪孚，元永贞，悔亡。' },
      { position: 6, label: '上六', text: '赍咨涕洟，无咎。' }
    ],
    interpretation: '萃卦象征聚集荟萃、精英汇聚。泽在地上，水聚成泽。得此卦者，人气聚集，宜聚会交流，集结力量。',
    advice: '众人拾柴火焰高。当前是聚拢人心的好时机。适合组织聚会、团队建设。集思广益，众人的智慧能解决难题。'
  },
  { // 46. 地风升
    id: 46, name: '地风升', binary: '011000', upperBinary: '000', lowerBinary: '011',
    judgment: '升：元亨，用见大人，勿恤，南征吉。',
    lines: [
      { position: 1, label: '初六', text: '允升，大吉。' },
      { position: 2, label: '九二', text: '孚乃利用禴，无咎。' },
      { position: 3, label: '九三', text: '升虚邑。' },
      { position: 4, label: '六四', text: '王用亨于岐山，吉无咎。' },
      { position: 5, label: '六五', text: '贞吉，升阶。' },
      { position: 6, label: '上六', text: '冥升，利于不息之贞。' }
    ],
    interpretation: '升卦象征上升晋级、步步高升。地中生木，日渐升高。得此卦者，事业上升，前途光明，宜不断进取。',
    advice: '芝麻开花节节高。此时运势上升，如树木生长，不可阻挡。抓住上升势头，持之以恒，自能到达新的高度。'
  },
  { // 47. 泽水困
    id: 47, name: '泽水困', binary: '010110', upperBinary: '110', lowerBinary: '010',
    judgment: '困：亨，贞，大人吉，无咎，有言不信。',
    lines: [
      { position: 1, label: '初六', text: '臀困于株木，入于幽谷，三岁不觌。' },
      { position: 2, label: '九二', text: '困于酒食，朱绂方来，利用亨祀，征凶，无咎。' },
      { position: 3, label: '六三', text: '困于石，据于蒺藜，入于其宫，不见其妻，凶。' },
      { position: 4, label: '九四', text: '来徐徐，困于金车，吝，有终。' },
      { position: 5, label: '九五', text: '劓刖，困于赤绂，乃徐有说，利用祭祀。' },
      { position: 6, label: '上六', text: '困于葛藟，于臲兀，曰动悔。有悔，征吉。' }
    ],
    interpretation: '困卦象征困顿窘迫、四面楚歌。泽中无水，枯竭困乏。得此卦者，处境艰难，诸多不顺，但坚守正道终能出困。',
    advice: '当前身处困境，处处受阻。保持信心，困境是暂时的。反省自身，坚守原则。有时困境反而能磨砺出真正的智慧。'
  },
  { // 48. 水风井
    id: 48, name: '水风井', binary: '011010', upperBinary: '010', lowerBinary: '011',
    judgment: '井：改邑不改井，无丧无得，往来井井。汔至，亦未繘井，羸其瓶，凶。',
    lines: [
      { position: 1, label: '初六', text: '井泥不食，旧井无禽。' },
      { position: 2, label: '九二', text: '井谷射鲋，瓮敝漏。' },
      { position: 3, label: '九三', text: '井渫不食，为我心恻，可用汲，王明，并受其福。' },
      { position: 4, label: '六四', text: '井甃，无咎。' },
      { position: 5, label: '九五', text: '井洌，寒泉食。' },
      { position: 6, label: '上六', text: '井收勿幕，有孚元吉。' }
    ],
    interpretation: '井卦象征源泉滋养、不变应万变。木入水中，汲水养人。得此卦者，宜固本培元，修好基础，资源共享。',
    advice: '打好基础是关键。如同水井，修缮好了才能源源不断地滋养他人。培养内在修养，修缮自身，福泽自来。'
  },
  { // 49. 泽火革
    id: 49, name: '泽火革', binary: '101110', upperBinary: '110', lowerBinary: '101',
    judgment: '革：己日乃孚，元亨利贞，悔亡。',
    lines: [
      { position: 1, label: '初九', text: '巩用黄牛之革。' },
      { position: 2, label: '六二', text: '己日乃革之，征吉，无咎。' },
      { position: 3, label: '九三', text: '征凶，贞厉。革言三就，有孚。' },
      { position: 4, label: '九四', text: '悔亡，有孚改命，吉。' },
      { position: 5, label: '九五', text: '大人虎变，未占有孚。' },
      { position: 6, label: '上六', text: '君子豹变，小人革面，征凶，居贞吉。' }
    ],
    interpretation: '革卦象征变革创新、除旧布新。泽中有火，水火相息而变。得此卦者，面对重大变革，宜顺势而为，主动求变。',
    advice: '是时候做出改变了！旧的模式已经行不通了。顺应时势，主动变革。改变可能带来阵痛，但不变则退。选择恰当的时机变革。'
  },
  { // 50. 火风鼎
    id: 50, name: '火风鼎', binary: '011101', upperBinary: '101', lowerBinary: '011',
    judgment: '鼎：元吉，亨。',
    lines: [
      { position: 1, label: '初六', text: '鼎颠趾，利出否，得妾以其子，无咎。' },
      { position: 2, label: '九二', text: '鼎有实，我仇有疾，不我能即，吉。' },
      { position: 3, label: '九三', text: '鼎耳革，其行塞，雉膏不食，方雨亏悔，终吉。' },
      { position: 4, label: '九四', text: '鼎折足，覆公餗，其形渥，凶。' },
      { position: 5, label: '六五', text: '鼎黄耳金铉，利贞。' },
      { position: 6, label: '上九', text: '鼎玉铉，大吉，无不利。' }
    ],
    interpretation: '鼎卦象征鼎力革新、稳固大器。木上有火，烹饪成新。得此卦者，事业稳固，适合建立新秩序、新体系。',
    advice: '革故鼎新，事业稳固。如同古鼎一样建立稳固的根基。当前适合开创事业、建立系统。稳步推进，大器可成。'
  },
  { // 51. 震为雷
    id: 51, name: '震为雷', binary: '100100', upperBinary: '100', lowerBinary: '100',
    judgment: '震：亨。震来虩虩，笑言哑哑。震惊百里，不丧匕鬯。',
    lines: [
      { position: 1, label: '初九', text: '震来虩虩，后笑言哑哑，吉。' },
      { position: 2, label: '六二', text: '震来厉，亿丧贝，跻于九陵，勿逐，七日得。' },
      { position: 3, label: '六三', text: '震苏苏，震行无眚。' },
      { position: 4, label: '九四', text: '震遂泥。' },
      { position: 5, label: '六五', text: '震往来厉，亿无丧，有事。' },
      { position: 6, label: '上六', text: '震索索，视矍矍，征凶。震不于其躬，于其邻，无咎。婚媾有言。' }
    ],
    interpretation: '震卦象征震动惊雷、临危不乱。两雷相叠，声势浩大。得此卦者，将遇突发事件或重大变化，宜沉着应对。',
    advice: '雷声再大，心不能乱。突发事件即将或已经发生。保持镇定是应对一切的关键。处变不惊，则能化险为夷。'
  },
  { // 52. 艮为山
    id: 52, name: '艮为山', binary: '001001', upperBinary: '001', lowerBinary: '001',
    judgment: '艮：艮其背，不获其身，行其庭，不见其人，无咎。',
    lines: [
      { position: 1, label: '初六', text: '艮其趾，无咎，利永贞。' },
      { position: 2, label: '六二', text: '艮其腓，不拯其随，其心不快。' },
      { position: 3, label: '九三', text: '艮其限，列其夤，厉薰心。' },
      { position: 4, label: '六四', text: '艮其身，无咎。' },
      { position: 5, label: '六五', text: '艮其辅，言有序，悔亡。' },
      { position: 6, label: '上九', text: '敦艮，吉。' }
    ],
    interpretation: '艮卦象征停止静守、适可而止。两山相叠，稳重不动。得此卦者，宜停下来思考，不可妄动，知止不殆。',
    advice: '该停下来的时候到了。继续前进可能带来风险，适可而止是智慧。静下心来思考，不言不行反而是最好的行动。'
  },
  { // 53. 风山渐
    id: 53, name: '风山渐', binary: '001011', upperBinary: '011', lowerBinary: '001',
    judgment: '渐：女归吉，利贞。',
    lines: [
      { position: 1, label: '初六', text: '鸿渐于干，小子厉，有言，无咎。' },
      { position: 2, label: '六二', text: '鸿渐于磐，饮食衎衎，吉。' },
      { position: 3, label: '九三', text: '鸿渐于陆，夫征不复，妇孕不育，凶。利御寇。' },
      { position: 4, label: '六四', text: '鸿渐于木，或得其桷，无咎。' },
      { position: 5, label: '九五', text: '鸿渐于陵，妇三岁不孕，终莫之胜，吉。' },
      { position: 6, label: '上九', text: '鸿渐于逵，其羽可用为仪，吉。' }
    ],
    interpretation: '渐卦象征循序渐进、按部就班。山上有木，缓慢生长。得此卦者，凡事不可急躁，循序渐进终能成功。',
    advice: '欲速则不达。如树木生长，急不来的事就不要急。一步一步来，循序渐进，每一步都走稳了，最终自然抵达目标。'
  },
  { // 54. 雷泽归妹
    id: 54, name: '雷泽归妹', binary: '110100', upperBinary: '100', lowerBinary: '110',
    judgment: '归妹：征凶，无攸利。',
    lines: [
      { position: 1, label: '初九', text: '归妹以娣，跛能履，征吉。' },
      { position: 2, label: '九二', text: '眇能视，利幽人之贞。' },
      { position: 3, label: '六三', text: '归妹以须，反归以娣。' },
      { position: 4, label: '九四', text: '归妹愆期，迟归有时。' },
      { position: 5, label: '六五', text: '帝乙归妹，其君之袂，不如其娣之袂良，月几望，吉。' },
      { position: 6, label: '上六', text: '女承筐无实，士刲羊无血，无攸利。' }
    ],
    interpretation: '归妹卦象征婚嫁结合、名不正则言不顺。雷动泽上，男女相悦。得此卦者，涉及结合、合作之事，须以正途而行。',
    advice: '结合与合作需要名正言顺。无论是婚恋还是商业合作，都应走正道、守规矩。不合适的结合宁可推迟，不可勉强。'
  },
  { // 55. 雷火丰
    id: 55, name: '雷火丰', binary: '101100', upperBinary: '100', lowerBinary: '101',
    judgment: '丰：亨，王假之，勿忧，宜日中。',
    lines: [
      { position: 1, label: '初九', text: '遇其配主，虽旬无咎，往有尚。' },
      { position: 2, label: '六二', text: '丰其蔀，日中见斗，往得疑疾，有孚发若，吉。' },
      { position: 3, label: '九三', text: '丰其沛，日中见沫，折其右肱，无咎。' },
      { position: 4, label: '九四', text: '丰其蔀，日中见斗，遇其夷主，吉。' },
      { position: 5, label: '六五', text: '来章，有庆誉，吉。' },
      { position: 6, label: '上六', text: '丰其屋，蔀其家，窥其户，阒其无人，三岁不觌，凶。' }
    ],
    interpretation: '丰卦象征丰盛盈满、如日中天。雷电交加，盛大光明。得此卦者，运势鼎盛，万事丰足，但要防盛极而衰。',
    advice: '如日中天，盛大光明！当前正处于运势的巅峰期。享受丰收的同时，要懂得惜福。盛极必衰，宜提前做好准备。'
  },
  { // 56. 火山旅
    id: 56, name: '火山旅', binary: '001101', upperBinary: '101', lowerBinary: '001',
    judgment: '旅：小亨，旅贞吉。',
    lines: [
      { position: 1, label: '初六', text: '旅琐琐，斯其所取灾。' },
      { position: 2, label: '六二', text: '旅即次，怀其资，得童仆贞。' },
      { position: 3, label: '九三', text: '旅焚其次，丧其童仆，贞厉。' },
      { position: 4, label: '九四', text: '旅于处，得其资斧，我心不快。' },
      { position: 5, label: '六五', text: '射雉一矢亡，终以誉命。' },
      { position: 6, label: '上九', text: '鸟焚其巢，旅人先笑后号咷，丧牛于易，凶。' }
    ],
    interpretation: '旅卦象征旅途在外、客居异乡。山上有火，行旅匆匆。得此卦者，处于变动不居的状态，出门在外或环境变化中。',
    advice: '人在旅途，身不由己。当前环境可能不稳定，需要适应变化。身处异乡或新环境时，低调谨慎为上。旅途虽艰，终有归处。'
  },
  { // 57. 巽为风
    id: 57, name: '巽为风', binary: '011011', upperBinary: '011', lowerBinary: '011',
    judgment: '巽：小亨，利有攸往，利见大人。',
    lines: [
      { position: 1, label: '初六', text: '进退，利武人之贞。' },
      { position: 2, label: '九二', text: '巽在床下，用史巫纷若，吉无咎。' },
      { position: 3, label: '九三', text: '频巽，吝。' },
      { position: 4, label: '六四', text: '悔亡，田获三品。' },
      { position: 5, label: '九五', text: '贞吉悔亡，无不利。无初有终，先庚三日，后庚三日，吉。' },
      { position: 6, label: '上九', text: '巽在床下，丧其资斧，贞凶。' }
    ],
    interpretation: '巽卦象征柔顺进入、风行草偃。两风相随，无孔不入。得此卦者，宜以柔克刚，顺势潜入，以退为进。',
    advice: '柔能克刚，顺势而为。如同风一样，看似柔弱却能渗透一切。当前以柔顺的姿态处世，反而能达成目标。'
  },
  { // 58. 兑为泽
    id: 58, name: '兑为泽', binary: '110110', upperBinary: '110', lowerBinary: '110',
    judgment: '兑：亨，利贞。',
    lines: [
      { position: 1, label: '初九', text: '和兑，吉。' },
      { position: 2, label: '九二', text: '孚兑，吉，悔亡。' },
      { position: 3, label: '六三', text: '来兑，凶。' },
      { position: 4, label: '九四', text: '商兑，未宁，介疾有喜。' },
      { position: 5, label: '九五', text: '孚于剥，有厉。' },
      { position: 6, label: '上六', text: '引兑。' }
    ],
    interpretation: '兑卦象征喜悦交流、言说分享。两泽相连，互相润泽。得此卦者，心情愉悦，人际关系顺畅，利于沟通谈判。',
    advice: '开口说话，分享喜悦。当前适合沟通交流、谈判协商。以和为贵，用言语化解矛盾。保持愉悦的心情，好运自会到来。'
  },
  { // 59. 风水涣
    id: 59, name: '风水涣', binary: '010011', upperBinary: '011', lowerBinary: '010',
    judgment: '涣：亨。王假有庙，利涉大川，利贞。',
    lines: [
      { position: 1, label: '初六', text: '用拯马壮，吉。' },
      { position: 2, label: '九二', text: '涣奔其机，悔亡。' },
      { position: 3, label: '六三', text: '涣其躬，无悔。' },
      { position: 4, label: '六四', text: '涣其群，元吉。涣有丘，匪夷所思。' },
      { position: 5, label: '九五', text: '涣汗其大号，涣王居，无咎。' },
      { position: 6, label: '上九', text: '涣其血，去逖出，无咎。' }
    ],
    interpretation: '涣卦象征涣散离散、重新凝聚。风行水上，波澜散开。得此卦者，原来聚拢的事物可能分散，但分散后可以重新凝聚。',
    advice: '旧的格局正在解散，但这是重组的前奏。不必惧怕分散，散去不好的，才能凝聚好的。凝聚人心、重建秩序正是时候。'
  },
  { // 60. 水泽节
    id: 60, name: '水泽节', binary: '110010', upperBinary: '010', lowerBinary: '110',
    judgment: '节：亨。苦节不可贞。',
    lines: [
      { position: 1, label: '初九', text: '不出户庭，无咎。' },
      { position: 2, label: '九二', text: '不出门庭，凶。' },
      { position: 3, label: '六三', text: '不节若，则嗟若，无咎。' },
      { position: 4, label: '六四', text: '安节，亨。' },
      { position: 5, label: '九五', text: '甘节，吉。往有尚。' },
      { position: 6, label: '上六', text: '苦节，贞凶，悔亡。' }
    ],
    interpretation: '节卦象征节制约束、适可而止。泽上有水，需堤坝节制。得此卦者，宜自我约束，适度节制，但也不可过于苛刻。',
    advice: '凡事有度，过犹不及。当前需要适度的自我约束。花钱、饮食、言行都要有节制。但也不能节到苦了自己，适中最好。'
  },
  { // 61. 风泽中孚
    id: 61, name: '风泽中孚', binary: '110011', upperBinary: '011', lowerBinary: '110',
    judgment: '中孚：豚鱼吉，利涉大川，利贞。',
    lines: [
      { position: 1, label: '初九', text: '虞吉，有它不燕。' },
      { position: 2, label: '九二', text: '鸣鹤在阴，其子和之。我有好爵，吾与尔靡之。' },
      { position: 3, label: '六三', text: '得敌，或鼓或罢，或泣或歌。' },
      { position: 4, label: '六四', text: '月几望，马匹亡，无咎。' },
      { position: 5, label: '九五', text: '有孚挛如，无咎。' },
      { position: 6, label: '上九', text: '翰音登于天，贞凶。' }
    ],
    interpretation: '中孚卦象征诚信中道、发自内心。泽上有风，感通万物。得此卦者，诚信是最大的资本，真心待人必有回应。',
    advice: '诚信能感天动地。发自内心的真诚是最好的策略。以信待人，以诚处世，连小鱼都能被感动。你的诚意会得到回应。'
  },
  { // 62. 雷山小过
    id: 62, name: '雷山小过', binary: '001100', upperBinary: '100', lowerBinary: '001',
    judgment: '小过：亨，利贞。可小事，不可大事。飞鸟遗之音，不宜上宜下，大吉。',
    lines: [
      { position: 1, label: '初六', text: '飞鸟以凶。' },
      { position: 2, label: '六二', text: '过其祖，遇其妣。不及其君，遇其臣。无咎。' },
      { position: 3, label: '九三', text: '弗过防之，从或戕之，凶。' },
      { position: 4, label: '九四', text: '无咎，弗过遇之。往厉必戒，勿用永贞。' },
      { position: 5, label: '六五', text: '密云不雨，自我西郊，公弋取彼在穴。' },
      { position: 6, label: '上六', text: '弗遇过之，飞鸟离之，凶，是谓灾眚。' }
    ],
    interpretation: '小过卦象征小有过越、宜下不宜上。山上有雷，声高而远。得此卦者，在小事上可以灵活，大事须谨慎保守。',
    advice: '小事灵活，大事稳重。小的事情可以稍微越过常规，但大的事情必须谨慎。此时宜谦卑低调，不可好高骛远。'
  },
  { // 63. 水火既济
    id: 63, name: '水火既济', binary: '101010', upperBinary: '010', lowerBinary: '101',
    judgment: '既济：亨小，利贞。初吉终乱。',
    lines: [
      { position: 1, label: '初九', text: '曳其轮，濡其尾，无咎。' },
      { position: 2, label: '六二', text: '妇丧其茀，勿逐，七日得。' },
      { position: 3, label: '九三', text: '高宗伐鬼方，三年克之，小人勿用。' },
      { position: 4, label: '六四', text: '繻有衣袽，终日戒。' },
      { position: 5, label: '九五', text: '东邻杀牛，不如西邻之禴祭，实受其福。' },
      { position: 6, label: '上六', text: '濡其首，厉。' }
    ],
    interpretation: '既济卦象征大功告成、事物已成。水在火上，烹煮完成。得此卦者，事情看似完成，但初期吉祥后期容易混乱，不可大意。',
    advice: '事情接近完成了，但要防功亏一篑。成功在望之时更容易出错。保持警惕，谨防后续问题。居安思危，善始善终。'
  },
  { // 64. 火水未济
    id: 64, name: '火水未济', binary: '010101', upperBinary: '101', lowerBinary: '010',
    judgment: '未济：亨。小狐汔济，濡其尾，无攸利。',
    lines: [
      { position: 1, label: '初六', text: '濡其尾，吝。' },
      { position: 2, label: '九二', text: '曳其轮，贞吉。' },
      { position: 3, label: '六三', text: '未济，征凶，利涉大川。' },
      { position: 4, label: '九四', text: '贞吉悔亡，震用伐鬼方，三年有赏于大国。' },
      { position: 5, label: '六五', text: '贞吉无悔，君子之光，有孚吉。' },
      { position: 6, label: '上九', text: '有孚于饮酒，无咎。濡其首，有孚失是。' }
    ],
    interpretation: '未济卦象征事未完成、来日方长。火在水上，不能相济。得此卦者，事情尚未完成，还需继续努力，但希望在前。',
    advice: '事情还没完成，但路在前方。不必灰心，未完成意味着还有机会。像小狐狸过河一样，小心谨慎地踏出每一步，终能到达彼岸。'
  }
];

// 构建索引
var HEX_BY_BINARY = {};
var HEX_BY_ID = {};
HEXAGRAMS.forEach(h => {
  HEX_BY_BINARY[h.binary] = h;
  HEX_BY_ID[h.id] = h;
});

// 通过上下卦binary查找
function getHexagramByTrigrams(upperBinary, lowerBinary) {
  const key = lowerBinary + upperBinary;
  return HEX_BY_BINARY[key] || null;
}
