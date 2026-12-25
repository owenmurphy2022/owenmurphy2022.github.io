import { LIFE_CONTENT as englishLife } from "../en/life";
import type { LifeContent, LifeCategoryMeta, CaptionLink } from "../en/life";

export const LIFE_CATEGORIES: readonly LifeCategoryMeta[] = [
  { id: "places", label: "旅行" },
  { id: "active", label: "运动" },
  { id: "making", label: "创作" },
  { id: "everyday", label: "日常" },
];

const photoTranslations: Record<
  string,
  {
    alt: string;
    city: string;
    caption: string;
    link?: CaptionLink;
  }
> = {
  "Farewell dinner at Yeli Xiali with friends from Move Crew before leaving Shanghai for Georgia Tech in Atlanta":
    {
      alt: "离开上海前往亚特兰大继续读书前，与 Move Crew 跑团朋友们在耶里夏丽聚餐",
      city: "上海",
      caption:
        "离开上海回亚特兰大继续读书前，和在 Move Crew 跑团认识的朋友们一起在耶里夏丽聚会吃饭",
    },
  "Celebrating Chris's birthday over dinner at Ye Shanghai in Shanghai": {
    alt: "在上海夜上海餐厅为 Chris 庆祝生日共进晚餐",
    city: "上海",
    caption:
      "在夜上海餐厅为最近在 Move Crew 跑团认识、来上海跑马拉松的 Chris 庆生吃饭",
  },
  "Standing in front of Canton Tower in Guangzhou": {
    alt: "在广州塔前的留影",
    city: "广州",
    caption: "广州塔前留影",
  },
  "Spending time with Li Kun and his family in Guangzhou": {
    alt: "在广州与李堃及其家人相聚",
    city: "广州",
    caption: "在广州拜访李堃及其家人",
    link: {
      text: "李堃",
      href: "https://www.linkedin.com/in/mac-li-16789b175/",
    },
  },
  "View of the Three Gorges Dam spanning the Yangtze River in Hubei, China": {
    alt: "中国湖北横跨长江的三峡大坝",
    city: "宜昌",
    caption:
      "三峡大坝：全球最大的水电站，32 台主力机组总装机容量达 22,500 兆瓦",
  },
  "Group photo after a Sunday morning run with Move Crew run club in Shanghai":
    {
      alt: "在上海与 Move Crew 跑团完成周日晨跑后的合影",
      city: "上海",
      caption: "与 Move Crew 的周日跑步",
    },
  "Evening skyline view along the Bund in Shanghai with Daniel Kaijzer and Iris":
    {
      alt: "与 Daniel Kaijzer 和 Iris 在上海外滩欣赏夜景",
      city: "上海",
      caption: "与 Daniel Kaijzer 和 Iris 共赏外滩夜景",
      link: {
        text: "Daniel Kaijzer",
        href: "https://www.linkedin.com/in/danielkaijzer/",
      },
    },
  "Building BetterMe at the La French Tech Shanghai Hackathon in Shanghai": {
    alt: "在上海参加上海法国科技黑客松并开发 BetterMe",
    city: "上海",
    caption:
      "参加上海法国科技黑客松，24 小时内为欧莱雅打造 AI 虚拟形象导师 BetterMe",
    link: {
      text: "上海法国科技黑客松",
      href: "https://www.frenchtechshanghai.com/upcoming-events/grow-ft-hackathon-2026/",
    },
  },
  "Along the Bund in Shanghai with Gavin, his family, and friends": {
    alt: "与 Gavin、他的家人和朋友们在上海外滩合影",
    city: "上海",
    caption: "与 Gavin、他的家人和朋友们同游上海外滩",
  },
  "Celebrating my birthday at a restaurant in Toronto": {
    alt: "在多伦多的一家餐厅庆祝生日",
    city: "多伦多",
    caption: "在多伦多餐厅庆祝生日",
  },
  "Visiting Stanford University campus with Dev": {
    alt: "与 Dev 一起参观斯坦福大学校园",
    city: "斯坦福",
    caption: "与 Dave 一起参观斯坦福大学校园",
    link: {
      text: "Dev",
      href: "https://www.linkedin.com/in/dev-kumar-409164134/",
    },
  },
  "Celebrating my older brother's bachelor party in Dallas": {
    alt: "在达拉斯庆祝大哥的单身派对",
    city: "达拉斯",
    caption: "在达拉斯庆祝大哥的单身派对",
  },
  "Dinner with friends in Old Town near Arlington": {
    alt: "在阿灵顿附近的老城与朋友们共进晚餐",
    city: "阿灵顿",
    caption: "在老城与朋友们共进晚餐",
  },
  "Visiting Yongzuo Temple (Twin Pagoda Temple) in Taiyuan with Yiran Xu": {
    alt: "与徐怡然在太原游览永祚寺（双塔寺）",
    city: "太原",
    caption: "与徐怡然同游太原标志性景观永祚寺（双塔寺）——文峰塔与宣文塔",
  },
  "View along the Great Wall of China winding over green mountain ridges near Beijing":
    {
      alt: "北京附近蜿蜒于青山之上的长城景色",
      city: "北京",
      caption: "语言沉浸学习期间徒步长城",
    },
  "Hall of Prayer for Good Harvests at the Temple of Heaven in Beijing": {
    alt: "北京天坛祈年殿",
    city: "北京",
    caption: "语言沉浸学习期间参观天坛",
  },
  "Celebrating Hendry's birthday in New York City": {
    alt: "在纽约市为 Hendry 庆祝生日",
    city: "纽约",
    caption: "在纽约为 Hendry 庆祝生日",
    link: {
      text: "Hendry",
      href: "https://www.linkedin.com/in/hendrychendrawan/",
    },
  },
  "Go-karting at Las Vegas Superkarts": {
    alt: "在拉斯维加斯 Superkarts 体验卡丁车",
    city: "拉斯维加斯",
    caption: "在拉斯维加斯体验卡丁车",
  },
  "Taking the Washington State Ferry from Seattle to Bainbridge Island across Puget Sound":
    {
      alt: "从西雅图乘坐华盛顿州立渡轮横渡普吉特海湾前往班布里奇岛",
      city: "西雅图",
      caption:
        "乘坐西雅图最具代表性的华盛顿州立渡轮航线，横渡普吉特海湾前往班布里奇岛",
    },
  "First omakase sushi dinner at Shiki Omakase in New York City with work friends":
    {
      alt: "在纽约 Shiki 厨师发办与同事一起体验人生第一次无菜单料理",
      city: "纽约",
      caption:
        "在纽约 Shiki Omakase 与同事聚餐，人生第一次吃厨师发办寿司，非常惊艳，8 贯左右大约花了 70 美元",
    },
  "Trip to Washington, D.C. with friends": {
    alt: "与朋友们在华盛顿特区旅行",
    city: "华盛顿特区",
    caption: "与朋友们在华盛顿特区旅行",
  },
  "Team Secret Santa gift exchange at the Astor Place office in New York City":
    {
      alt: "在纽约 Astor Place 办公室参加团队圣诞神秘礼物交换活动",
      city: "纽约",
      caption: "在纽约 Astor Place 办公室参加团队神秘圣诞老人交换礼物",
    },
  "Ice skating at Rockefeller Center in New York City": {
    alt: "在纽约洛克菲勒中心滑冰",
    city: "纽约",
    caption: "在纽约洛克菲勒中心滑冰",
  },
  "Visiting One World Trade Center while exploring New York City with roommates":
    {
      alt: "刚搬到纽约不久时与室友一起在世贸中心一号大楼附近探索城市",
      city: "纽约",
      caption: "刚来纽约不久，和当时的室友一起在世贸中心一号大楼附近探索城市",
    },
  "Shooting an AR-15 for the first time in Hallsville, Texas with my college roommate and his dad":
    {
      alt: "在德克萨斯州霍尔斯维尔与大学室友及其父亲一起第一次体验射击 AR-15 步枪",
      city: "霍尔斯维尔",
      caption:
        "夏天去当时大学室友的家乡德州霍尔斯维尔做客，跟着他和他的父亲第一次体验射击 AR-15 步枪，亲身体验了一把果然令人格外兴奋",
    },
};

export const LIFE_CONTENT: LifeContent = {
  locale: "zh",
  metaTitle: "生活随记 — Owen Li Murphy",
  metaDescription: "记录实验室之外的旅行、运动、创作与日常生活。",
  title: "生活随记",
  subtitle: "实验室之外的影像：旅途、运动、创作与日常生活。",
  intro:
    "工作和课程之外，我大多在周末与 Move Crew 沿上海滨江跑步、骑公路车，或折腾硬件与 3D 打印作品。这些照片记录了沿途的城市、训练日常与朋友。",
  allYearsLabel: "全部年份",
  yearSuffix: "年",
  yearHeadingSuffix: "年",
  allCategoriesLabel: "全部类别",
  allCitiesLabel: "全部城市",
  byYearLabel: "按年份",
  yearAlbumsLabel: "年份相册",
  compactGridLabel: "紧凑小图",
  randomPhotoLabel: "随机看一张",
  selectYearAria: "选择年份",
  categoryAria: "类别",
  cityAria: "城市",
  openPhotoPrefix: "查看大图：",
  loadErrorPrefix: "照片暂时无法加载：",
  emptyState: "没有同时符合这两个条件的照片。请把类别或城市改回“全部”。",
  photoSingular: "张照片",
  photoPlural: "张照片",
  citySingular: "座城市",
  cityPlural: "座城市",
  citySeparator: "、",
  months: [
    "",
    "1月",
    "2月",
    "3月",
    "4月",
    "5月",
    "6月",
    "7月",
    "8月",
    "9月",
    "10月",
    "11月",
    "12月",
  ],
  viewerAria: "照片查看器",
  closeViewerAria: "关闭",
  prevPhotoAria: "上一张",
  nextPhotoAria: "下一张",
  viewSameYearLabel: "查看同一年份的照片",
  categories: LIFE_CATEGORIES,
  photos: englishLife.photos.map((photo) => {
    const translations = photoTranslations[photo.alt];
    if (!translations) {
      throw new Error(`Missing Chinese life photo translation: ${photo.alt}`);
    }
    return {
      ...photo,
      ...translations,
    };
  }),
};
