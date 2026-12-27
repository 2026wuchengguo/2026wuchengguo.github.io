/* ============================================================
   商品数据（纯前端静态数据，无需后端和数据库）
   ============================================================ */

const PRODUCTS = [
  {
    id: 1,
    name: "连衣裙",
    type: "衣服",
    style: "时尚",
    price: 299.9,
    image: "assets/img/dress.svg",
    sizes: ["S", "M", "L"],
    desc: "收腰 A 字版型，垂坠感面料，适合通勤与约会，单穿或叠搭都好看。"
  },
  {
    id: 2,
    name: "白衬衫",
    type: "衣服",
    style: "休闲",
    price: 199.9,
    image: "assets/img/shirt.svg",
    sizes: ["S", "M", "L"],
    desc: "挺括的棉质白衬衫，经典翻领设计，宽松廓形，四季都能穿的百搭单品。"
  },
  {
    id: 3,
    name: "遮阳帽",
    type: "帽子",
    style: "休闲",
    price: 59.9,
    image: "assets/img/hat.svg",
    sizes: ["均码"],
    desc: "宽檐编织草帽，遮阳又显脸小，夏季出游和海边度假的必备单品。"
  },
  {
    id: 4,
    name: "皮鞋",
    type: "鞋",
    style: "正式",
    price: 599.9,
    image: "assets/img/leather-shoes.svg",
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    desc: "头层牛皮打造的德比鞋，线条干净利落，商务场合与正式穿搭的稳妥选择。"
  },
  {
    id: 5,
    name: "纯棉T恤",
    type: "衣服",
    style: "休闲",
    price: 120.0,
    image: "assets/img/tshirt.svg",
    sizes: ["S", "M", "L"],
    desc: "260g 重磅纯棉，版型不塌，领口不易变形，日常内搭外穿都合适。"
  },
  {
    id: 6,
    name: "针织马甲",
    type: "衣服",
    style: "时尚",
    price: 598.0,
    image: "assets/img/vest.svg",
    sizes: ["S", "M", "L"],
    desc: "V 领针织马甲，细腻的肌理感，叠穿衬衫立刻提升层次感。"
  },
  {
    id: 7,
    name: "棒球帽",
    type: "帽子",
    style: "运动",
    price: 99.0,
    image: "assets/img/cap.svg",
    sizes: ["均码"],
    desc: "经典六片式棒球帽，可调节后扣，运动休闲都能轻松驾驭。"
  },
  {
    id: 8,
    name: "运动鞋",
    type: "鞋",
    style: "运动",
    price: 166.0,
    image: "assets/img/sneakers.svg",
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    desc: "轻量缓震鞋底，透气网面鞋身，通勤、跑步、日常出行一双搞定。"
  }
];

const TYPES = ["全部", "衣服", "帽子", "鞋"];
const STYLES = ["全部", "时尚", "休闲", "正式", "运动"];
