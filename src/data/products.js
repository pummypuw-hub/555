export const productCategories = [
  { id: 'all', name: '全部产品' },
  { id: 'maotai', name: '茅台酒系列' },
  { id: 'xijiu', name: '习酒系列' },
  { id: 'tailai', name: '茅台醇系列' },
  { id: 'wangjia', name: '茅台王子酒系列' },
  { id: 'yingbin', name: '茅台迎宾酒系列' }
]

export const products = [
  {
    id: 1,
    name: '53%vol 500ml 贵州茅台酒（飞天）',
    price: 1499,
    originalPrice: 2599,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20luxury%20baijiu%20bottle%20Maotai%20Flying%20Heaven%20edition%20elegant%20red%20and%20gold%20packaging%20premium%20alcohol%20product%20photography&image_size=square',
    category: 'maotai',
    categoryName: '茅台酒系列',
    specification: '53%vol 500ml',
    description: '飞天茅台酒是贵州茅台酒股份有限公司出品的一款酱香型白酒，产于贵州省遵义市仁怀市茅台镇。飞天茅台酒以优质高粱、小麦为原料，采用传统工艺精心酿造，具有酱香突出、优雅细腻、酒体醇厚、回味悠长、空杯留香持久的特点。',
    hot: true,
    new: false,
    stock: 100,
    specifications: {
      酒精度: '53% vol',
      净含量: '500ml',
      原料: '高粱、小麦、水',
      香型: '酱香型',
      产地: '贵州省遵义市仁怀市茅台镇',
      储存条件: '阴凉、干燥、通风处保存',
      生产日期: '见瓶盖',
      保质期: '适宜条件下可长期保存'
    },
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20luxury%20baijiu%20bottle%20Maotai%20Flying%20Heaven%20edition%20elegant%20red%20and%20gold%20packaging%20premium%20alcohol%20product%20photography&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Maotai%20Flying%20Heaven%20baijiu%20gift%20box%20packaging%20red%20and%20gold%20premium%20Chinese%20liquor%20box&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Maotai%20baijiu%20bottle%20close%20up%20label%20detail%20Chinese%20calligraphy%20red%20gold&image_size=square'
    ]
  },
  {
    id: 2,
    name: '43%vol 500ml 贵州茅台酒（飞天）',
    price: 999,
    originalPrice: 1299,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20premium%20baijiu%20bottle%2043%20percent%20Maotai%20Flying%20Heaven%20elegant%20red%20packaging%20luxury%20alcohol&image_size=square',
    category: 'maotai',
    categoryName: '茅台酒系列',
    specification: '43%vol 500ml',
    description: '43度飞天茅台酒，酱香型白酒，口感柔和，适合更多消费者饮用。保留了茅台酒独特的酱香风格，同时酒精度适中，更易入口。',
    hot: true,
    new: true,
    stock: 150,
    specifications: {
      酒精度: '43% vol',
      净含量: '500ml',
      原料: '高粱、小麦、水',
      香型: '酱香型',
      产地: '贵州省遵义市仁怀市茅台镇',
      储存条件: '阴凉、干燥、通风处保存',
      生产日期: '见瓶盖',
      保质期: '适宜条件下可长期保存'
    },
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20premium%20baijiu%20bottle%2043%20percent%20Maotai%20Flying%20Heaven%20elegant%20red%20packaging%20luxury%20alcohol&image_size=square'
    ]
  },
  {
    id: 3,
    name: '53%vol 500ml 贵州茅台酒（珍品）',
    price: 4599,
    originalPrice: 5299,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ultra%20premium%20Chinese%20baijiu%20Maotai%20Precious%20Edition%20luxury%20ceramic%20bottle%20red%20and%20gold%20dragon%20design&image_size=square',
    category: 'maotai',
    categoryName: '茅台酒系列',
    specification: '53%vol 500ml',
    description: '珍品茅台酒，采用更高年份基酒精心勾调，品质更加卓越。包装精美，是送礼和收藏的绝佳选择。',
    hot: false,
    new: true,
    stock: 50,
    specifications: {
      酒精度: '53% vol',
      净含量: '500ml',
      原料: '高粱、小麦、水',
      香型: '酱香型',
      产地: '贵州省遵义市仁怀市茅台镇',
      储存条件: '阴凉、干燥、通风处保存',
      生产日期: '见瓶盖',
      保质期: '适宜条件下可长期保存'
    },
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ultra%20premium%20Chinese%20baijiu%20Maotai%20Precious%20Edition%20luxury%20ceramic%20bottle%20red%20and%20gold%20dragon%20design&image_size=square'
    ]
  },
  {
    id: 4,
    name: '53%vol 500ml 习酒·窖藏1988',
    price: 788,
    originalPrice: 999,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20premium%20baijiu%20Xijiu%20Cellar%201988%20elegant%20dark%20red%20and%20gold%20packaging%20luxury%20liquor%20bottle&image_size=square',
    category: 'xijiu',
    categoryName: '习酒系列',
    specification: '53%vol 500ml',
    description: '习酒·窖藏1988，酱香型白酒，采用传统工艺酿造，口感醇厚，香气幽雅，是习酒系列的明星产品。',
    hot: true,
    new: false,
    stock: 200,
    specifications: {
      酒精度: '53% vol',
      净含量: '500ml',
      原料: '高粱、小麦、水',
      香型: '酱香型',
      产地: '贵州省习水县习酒镇',
      储存条件: '阴凉、干燥、通风处保存',
      生产日期: '见瓶盖',
      保质期: '适宜条件下可长期保存'
    },
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20premium%20baijiu%20Xijiu%20Cellar%201988%20elegant%20dark%20red%20and%20gold%20packaging%20luxury%20liquor%20bottle&image_size=square'
    ]
  },
  {
    id: 5,
    name: '53%vol 500ml 茅台王子酒（酱香经典）',
    price: 298,
    originalPrice: 398,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Moutai%20Prince%20Wine%20classic%20soy%20sauce%20aroma%20style%20red%20and%20gold%20packaging%20affordable%20premium%20Chinese%20baijiu&image_size=square',
    category: 'wangjia',
    categoryName: '茅台王子酒系列',
    specification: '53%vol 500ml',
    description: '茅台王子酒，酱香经典，采用茅台酒传统工艺酿造，品质优秀，价格亲民，是日常饮用和亲友聚会的理想选择。',
    hot: true,
    new: false,
    stock: 300,
    specifications: {
      酒精度: '53% vol',
      净含量: '500ml',
      原料: '高粱、小麦、水',
      香型: '酱香型',
      产地: '贵州省遵义市仁怀市茅台镇',
      储存条件: '阴凉、干燥、通风处保存',
      生产日期: '见瓶盖',
      保质期: '适宜条件下可长期保存'
    },
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Moutai%20Prince%20Wine%20classic%20soy%20sauce%20aroma%20style%20red%20and%20gold%20packaging%20affordable%20premium%20Chinese%20baijiu&image_size=square'
    ]
  },
  {
    id: 6,
    name: '53%vol 500ml 茅台迎宾酒（紫）',
    price: 168,
    originalPrice: 218,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Moutai%20Guest%20Wine%20Purple%20Edition%20affordable%20Chinese%20baijiu%20purple%20and%20gold%20packaging%20everyday%20drinking&image_size=square',
    category: 'yingbin',
    categoryName: '茅台迎宾酒系列',
    specification: '53%vol 500ml',
    description: '茅台迎宾酒，茅台集团入门级产品，品质稳定，价格实惠，是日常饮用和招待亲友的好选择。',
    hot: false,
    new: false,
    stock: 500,
    specifications: {
      酒精度: '53% vol',
      净含量: '500ml',
      原料: '高粱、小麦、水',
      香型: '酱香型',
      产地: '贵州省遵义市仁怀市茅台镇',
      储存条件: '阴凉、干燥、通风处保存',
      生产日期: '见瓶盖',
      保质期: '适宜条件下可长期保存'
    },
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Moutai%20Guest%20Wine%20Purple%20Edition%20affordable%20Chinese%20baijiu%20purple%20and%20gold%20packaging%20everyday%20drinking&image_size=square'
    ]
  }
]
