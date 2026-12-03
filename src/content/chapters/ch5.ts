import type { Chapter } from '../../types/content'

export const ch5: Chapter = {
  id: 'ch5',
  order: 5,
  title: '第五章 网络层 · 控制平面',
  en: 'Network Layer · Control Plane',
  intro: '先在三台路由器上手算最短路径，再把视野扩大到自治系统，解释 BGP 为什么选择一个出口。',
  pptFile: 'Chapter4-5.pptx',
  sections: [
    {
      id: 's5.1',
      title: '5.1 从拓扑算出下一跳',
      subsections: [
        {
          id: 's5.1.1',
          title: '从拓扑算出下一跳',
          knowledge: [
            {
              id: 'k5.1.1',
              title: '链路状态与 Dijkstra 表',
              en: 'Link-state routing',
              summary: '给定拓扑和非负链路代价，要为本路由器生成下一跳。链路状态算法先向同一区域洪泛链路信息，再让每个路由器以自身为根计算最短路径树。',
              tags: [
                '链路状态与 Dijkstra 表',
                'Link-state routing'
              ],
              sources: [
                {
                  kind: 'ppt',
                  ppt: 'Chapter4-5',
                  slides: [
                    109,
                    110,
                    111,
                    112,
                    113,
                    114,
                    115,
                    116,
                    117,
                    118,
                    119,
                    120,
                    121,
                    122,
                    123,
                    124,
                    125,
                    126,
                    127,
                    128,
                    129,
                    130,
                    131,
                    132,
                    133,
                    134,
                    135
                  ]
                },
                {
                  kind: 'supplement',
                  note: '配套算例与辨析'
                }
              ],
              insight: {
                why: '给定拓扑和非负链路代价，要为本路由器生成下一跳。链路状态算法先向同一区域洪泛链路信息，再让每个路由器以自身为根计算最短路径树。',
                mechanism: '得到前驱链后，从目的节点逆向回到源点，取正向路径的第一个邻居作为下一跳。不同路由器以不同根运行，同一份拓扑信息会产生各自的转发表。'
              },
              blocks: [
                {
                  type: 'p',
                  text: '给定拓扑和非负链路代价，要为本路由器生成下一跳。链路状态算法先向同一区域洪泛链路信息，再让每个路由器以自身为根计算最短路径树。'
                },
                {
                  type: 'h',
                  text: '工作过程'
                },
                {
                  type: 'p',
                  text: '维护已确定集合、暂定距离和前驱。每轮选未确定节点中距离最小者，加入集合，再用它到各邻居的路径尝试缩短暂定距离。洪泛需用序号等机制识别重复或陈旧通告。'
                },
                {
                  type: 'p',
                  text: '得到前驱链后，从目的节点逆向回到源点，取正向路径的第一个邻居作为下一跳。不同路由器以不同根运行，同一份拓扑信息会产生各自的转发表。'
                },
                {
                  type: 'example',
                  title: '沿着例子推一遍',
                  steps: [
                    '设 A–B 代价 2、A–C 为 6、B–C 为 1',
                    '由 A 开始先确定 B，经 B 到 C 的候选代价为 3，小于 6；于是到 C 的下一跳也填 B'
                  ]
                },
                {
                  type: 'callout',
                  tone: 'warning',
                  title: '易错点',
                  text: '只按直连边权排序会出错。每轮比较的是从源点累计得到的暂定距离，链路代价随流量变化还可能导致路径振荡。'
                },
                {
                  type: 'knowledgeRef',
                  knowledgeId: 'k4.1.1'
                }
              ],
              questionIds: [
                'q5.1.1-01'
              ],
              related: [
                'k4.1.1'
              ]
            },
            {
              id: 'k5.1.2',
              title: '距离向量与 Bellman–Ford 更新',
              en: 'Distance-vector routing',
              summary: '当每台路由器只知道自己的邻居时，仍可协作寻路。距离向量记录本机估计的各目的最小代价，更新所需的信息来自邻居最近通告的距离。',
              tags: [
                '距离向量与 Bellman–Ford 更新',
                'Distance-vector routing'
              ],
              sources: [
                {
                  kind: 'ppt',
                  ppt: 'Chapter4-5',
                  slides: [
                    136,
                    137,
                    138,
                    139,
                    140,
                    141,
                    142,
                    143,
                    144,
                    145,
                    146
                  ]
                },
                {
                  kind: 'supplement',
                  note: '配套算例与辨析'
                }
              ],
              insight: {
                why: '当每台路由器只知道自己的邻居时，仍可协作寻路。距离向量记录本机估计的各目的最小代价，更新所需的信息来自邻居最近通告的距离。',
                mechanism: '好消息通常较快扩散。链路失效后，两台设备可能把对方的旧通告误认为独立路径，产生环路与计数到无穷。毒性逆转能处理典型双节点互骗，不能消除所有多节点环路。'
              },
              blocks: [
                {
                  type: 'p',
                  text: '当每台路由器只知道自己的邻居时，仍可协作寻路。距离向量记录本机估计的各目的最小代价，更新所需的信息来自邻居最近通告的距离。'
                },
                {
                  type: 'h',
                  text: '工作过程'
                },
                {
                  type: 'p',
                  text: '逐个枚举邻居，把到该邻居的链路成本加上邻居报告的剩余距离，选最小值并保存对应下一跳。链路代价或邻居向量变化会触发异步更新。'
                },
                {
                  type: 'p',
                  text: '好消息通常较快扩散。链路失效后，两台设备可能把对方的旧通告误认为独立路径，产生环路与计数到无穷。毒性逆转能处理典型双节点互骗，不能消除所有多节点环路。'
                },
                {
  type: 'formula',
  latex: 'D_x(z)=\\min_{v}\\{c(x,v)+D_v(z)\\}'
},
{
  type: 'vars',
  items: [
    {
      symbol: 'v',
      meaning: '本节点 x 的直连邻居'
    },
    {
      symbol: 'c(x,v)',
      meaning: '到邻居的链路代价'
    },
    {
      symbol: 'D_v(z)',
      meaning: '邻居报告的到目的 z 的距离'
    }
  ]
},
{
                  type: 'example',
                  title: '沿着例子推一遍',
                  steps: [
                    'X 到 A、B 的成本分别为 2、4，二者报告到 Z 的距离分别为 6、1',
                    '经 A 的候选为 8，经 B 的候选为 5，X 选择 B'
                  ]
                },
                {
                  type: 'callout',
                  tone: 'warning',
                  title: '易错点',
                  text: '链路状态交换局部链路信息，接收者重建拓扑。距离向量交换到目的地的估计，接收者通常不掌握整条路径。'
                },
                {
                  type: 'knowledgeRef',
                  knowledgeId: 'k4.1.1'
                }
              ],
              questionIds: [
                'q5.1.2-01'
              ],
              related: [
                'k4.1.1'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 's5.2',
      title: '5.2 从域内路由走向互联网',
      subsections: [
        {
          id: 's5.2.1',
          title: '从域内路由走向互联网',
          knowledge: [
            {
              id: 'k5.2.1',
              title: '自治系统、RIP 与 OSPF',
              en: 'Intra-AS routing',
              summary: '互联网由不同管理机构运营。把路由器划入自治系统（AS）后，域内可自行选择度量与协议，边界设备再与外部交换可达前缀。',
              tags: [
                '自治系统、RIP 与 OSPF',
                'Intra-AS routing'
              ],
              sources: [
                {
                  kind: 'ppt',
                  ppt: 'Chapter4-5',
                  slides: [
                    147,
                    148,
                    149,
                    150,
                    151,
                    152,
                    153,
                    154,
                    155,
                    156,
                    157,
                    158,
                    159,
                    160,
                    161,
                    162,
                    163,
                    164
                  ]
                },
                {
                  kind: 'supplement',
                  note: '配套算例与辨析'
                }
              ],
              insight: {
                why: '互联网由不同管理机构运营。把路由器划入自治系统（AS）后，域内可自行选择度量与协议，边界设备再与外部交换可达前缀。',
                mechanism: '大型 OSPF 域可分为多个区域，通过骨干区域连接。区域边界路由器传播区域间可达信息，限制详细拓扑的传播范围；AS 边界路由器可引入外部路由。'
              },
              blocks: [
                {
                  type: 'p',
                  text: '互联网由不同管理机构运营。把路由器划入自治系统（AS）后，域内可自行选择度量与协议，边界设备再与外部交换可达前缀。'
                },
                {
                  type: 'h',
                  text: '工作过程'
                },
                {
                  type: 'p',
                  text: 'RIP 是距离向量协议，以跳数为度量，16 表示不可达。周期通告和超时机制让路由逐步收敛。OSPF 在区域内洪泛链路状态通告，按可配置成本计算最短路径。'
                },
                {
                  type: 'p',
                  text: '大型 OSPF 域可分为多个区域，通过骨干区域连接。区域边界路由器传播区域间可达信息，限制详细拓扑的传播范围；AS 边界路由器可引入外部路由。'
                },
                {
                  type: 'example',
                  title: '沿着例子推一遍',
                  steps: [
                    '一条两跳路径使用慢线路，一条三跳路径使用高速链路',
                    'RIP 在可用路径中偏好两跳；若高速链路的总 OSPF 成本更低，OSPF 可以选三跳'
                  ]
                },
                {
                  type: 'callout',
                  tone: 'warning',
                  title: '易错点',
                  text: 'AS 是管理和路由策略边界，OSPF 区域是一个 AS 内部的路由组织方式。二者不能在图上直接互换。'
                },
                {
                  type: 'knowledgeRef',
                  knowledgeId: 'k1.3.7'
                }
              ],
              questionIds: [
                'q5.2.1-01'
              ],
              related: [
                'k1.3.7'
              ]
            },
            {
              id: 'k5.2.2',
              title: 'BGP 策略与热土豆选路',
              en: 'Border Gateway Protocol',
              summary: '路由器能到达多个出口，并不意味着它可以对外提供任意中转服务。BGP 用前缀和路径属性传递可达性，网络运营者按商业或管理策略决定接受、优选和通告哪些路径。',
              tags: [
                'BGP 策略与热土豆选路',
                'Border Gateway Protocol'
              ],
              sources: [
                {
                  kind: 'ppt',
                  ppt: 'Chapter4-5',
                  slides: [
                    149,
                    150,
                    151,
                    152,
                    153,
                    165,
                    166,
                    167,
                    168,
                    169,
                    170,
                    171,
                    172,
                    173,
                    174,
                    175,
                    176,
                    177
                  ]
                },
                {
                  kind: 'supplement',
                  note: '配套算例与辨析'
                }
              ],
              insight: {
                why: '路由器能到达多个出口，并不意味着它可以对外提供任意中转服务。BGP 用前缀和路径属性传递可达性，网络运营者按商业或管理策略决定接受、优选和通告哪些路径。',
                mechanism: '按课件简化顺序，先看本地偏好，再比较 AS-PATH 长度。在前面的条件打平时，可选择到 BGP 下一跳的域内成本较低的出口，即热土豆选路。BGP 消息包括 OPEN、UPDATE、KEEPALIVE、NOTIFICATION。'
              },
              blocks: [
                {
                  type: 'p',
                  text: '路由器能到达多个出口，并不意味着它可以对外提供任意中转服务。BGP 用前缀和路径属性传递可达性，网络运营者按商业或管理策略决定接受、优选和通告哪些路径。'
                },
                {
                  type: 'h',
                  text: '工作过程'
                },
                {
                  type: 'p',
                  text: 'eBGP 在不同 AS 之间交换路由，iBGP 在 AS 内传播已学到的外部路由。AS-PATH 记录经过的自治系统，可用于发现包含本 AS 的环路；NEXT-HOP 指向下一跳，域内路由负责使它可达。'
                },
                {
                  type: 'p',
                  text: '按课件简化顺序，先看本地偏好，再比较 AS-PATH 长度。在前面的条件打平时，可选择到 BGP 下一跳的域内成本较低的出口，即热土豆选路。BGP 消息包括 OPEN、UPDATE、KEEPALIVE、NOTIFICATION。'
                },
                {
                  type: 'example',
                  title: '沿着例子推一遍',
                  steps: [
                    '某前缀经甲出口本地偏好 200、AS 路径长 4，经乙出口偏好 100、路径长 2',
                    '若两条路径均可用，先按本地偏好选甲，再查域内表决定如何到甲'
                  ]
                },
                {
                  type: 'callout',
                  tone: 'warning',
                  title: '易错点',
                  text: '课件第 176 页讨论单一算法难以覆盖全球规模与策略。LS 和 DV 的思想在实际域内协议中仍然适用。'
                },
                {
                  type: 'knowledgeRef',
                  knowledgeId: 'k1.3.7'
                }
              ],
              questionIds: [
                'q5.2.2-01'
              ],
              related: [
                'k1.3.7'
              ]
            }
          ]
        }
      ]
    }
  ],
  summary: {
    id: 'sum-ch5',
    chapterId: 'ch5',
    title: '第五章 网络层 · 控制平面复习',
    framework: [
      {
        type: 'list',
        items: [
          '5.1 从拓扑算出下一跳',
          '5.2 从域内路由走向互联网'
        ]
      }
    ],
    background: [
      {
        type: 'p',
        text: '先在三台路由器上手算最短路径，再把视野扩大到自治系统，解释 BGP 为什么选择一个出口。'
      }
    ],
    mechanisms: [
      {
        type: 'list',
        items: [
          '得到前驱链后，从目的节点逆向回到源点，取正向路径的第一个邻居作为下一跳。不同路由器以不同根运行，同一份拓扑信息会产生各自的转发表。',
          '好消息通常较快扩散。链路失效后，两台设备可能把对方的旧通告误认为独立路径，产生环路与计数到无穷。毒性逆转能处理典型双节点互骗，不能消除所有多节点环路。',
          '大型 OSPF 域可分为多个区域，通过骨干区域连接。区域边界路由器传播区域间可达信息，限制详细拓扑的传播范围；AS 边界路由器可引入外部路由。',
          '按课件简化顺序，先看本地偏好，再比较 AS-PATH 长度。在前面的条件打平时，可选择到 BGP 下一跳的域内成本较低的出口，即热土豆选路。BGP 消息包括 OPEN、UPDATE、KEEPALIVE、NOTIFICATION。'
        ]
      }
    ],
    formulas: [
      {
        type: 'p',
        text: '最短路松弛时比较已有距离与经新节点的候选距离；距离向量则取各邻居候选成本的最小值。'
      }
    ],
    examPoints: [
      {
        type: 'list',
        items: [
          'A 到 B 为 3，到 C 为 7；B 到 D 为 2，C 到 D 为 1。按该拓扑求 A 到 D 的代价与下一跳。',
          '邻居 A 报告到 Z 的距离为 1，B 报告为 3。本机到 A、B 的代价分别为 5、1，应选谁？',
          '同一 AS 的两台 OSPF 路由器收到相同区域拓扑，为什么它们的下一跳表仍不同？',
          '两个出口收到相同本地偏好和 AS 路径长度的路由，其他优先条件相同。到两出口的域内成本为 8 和 3，如何选？'
        ]
      }
    ],
    confusions: [
      {
        type: 'p',
        text: '区分 LS 的全局拓扑、DV 的邻居估计、BGP 的路径属性和本地策略。'
      }
    ],
    misconceptions: [
      {
        type: 'list',
        items: [
          '只按直连边权排序会出错。每轮比较的是从源点累计得到的暂定距离，链路代价随流量变化还可能导致路径振荡。',
          '链路状态交换局部链路信息，接收者重建拓扑。距离向量交换到目的地的估计，接收者通常不掌握整条路径。',
          'AS 是管理和路由策略边界，OSPF 区域是一个 AS 内部的路由组织方式。二者不能在图上直接互换。',
          '课件第 176 页讨论单一算法难以覆盖全球规模与策略。LS 和 DV 的思想在实际域内协议中仍然适用。'
        ]
      }
    ],
    connections: [
      {
        type: 'p',
        text: '控制平面生成可达前缀和下一跳，第四章的数据平面逐包查询这些表项。'
      }
    ],
    mnemonics: [
      {
        type: 'p',
        text: '合上讲义，独立完成下面的练习。每次写出判断所用的字段、计算步骤和成立条件，再展开参考答案。'
      }
    ],
    questionIds: [
      'q5.1.1-01',
      'q5.1.2-01',
      'q5.2.1-01',
      'q5.2.2-01'
    ]
  }
}
