import type { Question } from '../../types/content'

export const networkQuestions: Question[] = [
  {
    id: 'q4.1.1-01',
    type: 'short',
    chapterId: 'ch4',
    knowledgeId: 'k4.1.1',
    tags: [
      '转发、路由与虚电路'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter4-5',
      slides: [
        4,
        5,
        6,
        7,
        8,
        9,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22
      ]
    },
    stem: [
      {
        type: 'p',
        text: '转发表已经生成，一台路由器用它选择出口。这一动作属于哪个平面？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '数据平面。控制平面负责决定或学习表项，本次操作只查询已有表项。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: 'TCP 三次握手发生在端系统。沿途 IP 路由器无需为该 TCP 连接建立一条虚电路。'
      }
    ]
  },
  {
    id: 'q4.1.2-01',
    type: 'short',
    chapterId: 'ch4',
    knowledgeId: 'k4.1.2',
    tags: [
      '路由器内部与队列'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter4-5',
      slides: [
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33
      ]
    },
    stem: [
      {
        type: 'p',
        text: '同一输入队列的第二个分组要去空闲出口，却不能通过。哪种结构导致了等待？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '单个先进先出输入队列。第一个分组占据队首，形成队首阻塞（HOL）。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '按容量与典型 RTT 的乘积估算缓冲是经验规则。大量独立 TCP 流时还可按流数平方根缩减估计，题目应说明所用模型。'
      }
    ]
  },
  {
    id: 'q4.2.1-01',
    type: 'short',
    chapterId: 'ch4',
    knowledgeId: 'k4.2.1',
    tags: [
      'IPv4 首部与分片重组'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter4-5',
      slides: [
        35,
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        45,
        46,
        47,
        48
      ]
    },
    stem: [
      {
        type: 'p',
        text: '总长 2020 字节，首部 20 字节，MTU 为 1020。若允许分片，第二片偏移字段是多少？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '每片最多承载 1000 字节，正好是 8 的倍数。第二片从原载荷第 1000 字节处开始，偏移字段填 125。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '偏移量不包含各片首部。若题目设置 DF 且报文太大，路由器丢弃并通常返回需要分片的 ICMP 差错消息。'
      }
    ]
  },
  {
    id: 'q4.2.2-01',
    type: 'short',
    chapterId: 'ch4',
    knowledgeId: 'k4.2.2',
    tags: [
      '子网、CIDR 与最长前缀匹配'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter4-5',
      slides: [
        17,
        18,
        19,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        60,
        61,
        62,
        63,
        64,
        65,
        66,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        82
      ]
    },
    stem: [
      {
        type: 'p',
        text: '表项 192.0.2.0/24 经 A，192.0.2.128/26 经 B，默认经 C。发往 192.0.2.195 时选哪一项？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '选 A。/26 只覆盖 .128 至 .191；/24 和默认项都匹配，其中 /24 更具体。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '比较两条路由时先验证二者都匹配，再比较长度。一个很长却不匹配的前缀对当前目的地址没有作用。'
      }
    ]
  },
  {
    id: 'q4.2.3-01',
    type: 'short',
    chapterId: 'ch4',
    knowledgeId: 'k4.2.3',
    tags: [
      'DHCP 配置与 NAT 映射'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter4-5',
      slides: [
        83,
        84,
        85,
        86,
        87,
        88,
        89,
        90,
        91,
        92,
        93,
        94,
        95,
        96,
        97
      ]
    },
    stem: [
      {
        type: 'p',
        text: '笔记本已经获得租约，外网仍无法主动连接其私有地址。解释这两个现象为何可以同时成立。'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '租约只使主机获得本地网络配置。私有地址不在公网路由，入站访问需要可达的公网入口及相应 NAT 映射或中继。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: 'DHCP 的默认网关告诉主机下一跳的 IP，主机仍须用 ARP 获得局域网上下一跳的 MAC。地址租约也不会自动创建公网入站映射。'
      }
    ]
  },
  {
    id: 'q4.3.1-01',
    type: 'short',
    chapterId: 'ch4',
    knowledgeId: 'k4.3.1',
    tags: [
      'ICMP、IPv6 与隧道'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter4-5',
      slides: [
        99,
        100,
        102,
        103,
        104,
        105,
        106,
        107
      ]
    },
    stem: [
      {
        type: 'p',
        text: '探测得到第三跳 RTT 低于第二跳。能否据此推出链路传播时延为负？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '不能。每次探测是独立的往返测量，排队、响应处理与返回路径都可能不同。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '下一跳在隧道内部看见的是外层地址。隧道封装产生额外首部开销，不能把封装直接等同于 IPv4 与 IPv6 地址翻译。'
      }
    ]
  },
  {
    id: 'q5.1.1-01',
    type: 'short',
    chapterId: 'ch5',
    knowledgeId: 'k5.1.1',
    tags: [
      '链路状态与 Dijkstra 表'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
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
    stem: [
      {
        type: 'p',
        text: 'A 到 B 为 3，到 C 为 7；B 到 D 为 2，C 到 D 为 1。按该拓扑求 A 到 D 的代价与下一跳。'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '两条候选路径分别为 5 和 8。最小代价为 5，从 A 发出时交给 B。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '只按直连边权排序会出错。每轮比较的是从源点累计得到的暂定距离，链路代价随流量变化还可能导致路径振荡。'
      }
    ]
  },
  {
    id: 'q5.1.2-01',
    type: 'short',
    chapterId: 'ch5',
    knowledgeId: 'k5.1.2',
    tags: [
      '距离向量与 Bellman–Ford 更新'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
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
    stem: [
      {
        type: 'p',
        text: '邻居 A 报告到 Z 的距离为 1，B 报告为 3。本机到 A、B 的代价分别为 5、1，应选谁？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '经 A 总成本为 6，经 B 为 4，应选 B。不能仅比较邻居报告的数字。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '链路状态交换局部链路信息，接收者重建拓扑。距离向量交换到目的地的估计，接收者通常不掌握整条路径。'
      }
    ]
  },
  {
    id: 'q5.2.1-01',
    type: 'short',
    chapterId: 'ch5',
    knowledgeId: 'k5.2.1',
    tags: [
      '自治系统、RIP 与 OSPF'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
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
    stem: [
      {
        type: 'p',
        text: '同一 AS 的两台 OSPF 路由器收到相同区域拓扑，为什么它们的下一跳表仍不同？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '每台路由器以自身为根运行最短路径计算，出发位置不同，首跳可以不同。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: 'AS 是管理和路由策略边界，OSPF 区域是一个 AS 内部的路由组织方式。二者不能在图上直接互换。'
      }
    ]
  },
  {
    id: 'q5.2.2-01',
    type: 'short',
    chapterId: 'ch5',
    knowledgeId: 'k5.2.2',
    tags: [
      'BGP 策略与热土豆选路'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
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
    stem: [
      {
        type: 'p',
        text: '两个出口收到相同本地偏好和 AS 路径长度的路由，其他优先条件相同。到两出口的域内成本为 8 和 3，如何选？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '选成本 3 的出口，把包较早交出本 AS。这一步使用域内距离，前提是更高优先级属性已经打平。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '课件第 176 页讨论单一算法难以覆盖全球规模与策略。LS 和 DV 的思想在实际域内协议中仍然适用。'
      }
    ]
  },
  {
    id: 'q6.1.1-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.1.1',
    tags: [
      '一跳交付与 CRC 检错'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        14,
        15,
        16,
        17,
        18,
        19
      ]
    },
    stem: [
      {
        type: 'p',
        text: '课件第 19 页的接收串为 1101000111010，生成多项式为四次项、二次项和常数项之和。如何判断？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '生成串写成 10101，直接对收到的码字做异或长除。余数非零，判为检测到差错；接收校验时无需再补四个零。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: 'CRC 余数为零只表示未检出差错。一些多比特差错模式会漏检，是否重传还取决于链路协议。'
      }
    ]
  },
  {
    id: 'q6.2.1-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.2.1',
    tags: [
      '共享信道与 ALOHA'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        41,
        42,
        43,
        44,
        45,
        46,
        47
      ]
    },
    stem: [
      {
        type: 'p',
        text: '比较低负载时固定时分和随机接入的表现。为什么随机接入有时能更快发出一帧？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '固定时分要等自己的时隙。随机接入在竞争者少时可很快获得信道，但代价是多站同时发送时需要处理碰撞。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: 'DOCSIS 结合频分、上行时隙和竞争请求。不能因它使用时隙就认定每个用户永远占有一段固定带宽。'
      }
    ]
  },
  {
    id: 'q6.2.2-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.2.2',
    tags: [
      '载波侦听、碰撞检测与退避'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        34,
        35,
        36,
        37,
        38,
        39,
        40
      ]
    },
    stem: [
      {
        type: 'p',
        text: '在 10 Mbit/s 半双工以太网上，给定 K 为 2，单算退避等待有多少微秒？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '102.4 微秒。一个时隙含 512 个比特时间，两个时隙相当于发送 1024 比特的时间。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '题目给 B 的 K 为 3；若假定这是首次碰撞，则合法值只有 0 或 1。应区分题设指定的退避值与实际算法允许的范围。现代全双工交换式以太网无需争用这一信道。'
      }
    ]
  },
  {
    id: 'q6.3.1-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.3.1',
    tags: [
      'ARP 与跨网段逐跳封装'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59
      ]
    },
    stem: [
      {
        type: 'p',
        text: 'A 要访问外网服务器 S，已知 S 的 IP，网关的 ARP 条目已过期。ARP 请求目标 IP 填谁？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '填本地下一跳网关接口的 IP。请求帧在本地广播，后续承载应用数据的 IP 数据报仍以 S 为目的地。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: 'ARP 请求不会由普通路由器转发到另一个广播域。看到 ARP 查询网关并不表示应用要与网关本身建立连接。'
      }
    ]
  },
  {
    id: 'q6.3.2-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.3.2',
    tags: [
      '以太网、PPP 与交换机自学习'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        61,
        62,
        63,
        64,
        65,
        66,
        67,
        69,
        70,
        71,
        72,
        73,
        74,
        75,
        76,
        77,
        78
      ]
    },
    stem: [
      {
        type: 'p',
        text: '一台交换机刚重启，收到目的 B、源 A 的首帧。它现在能确定谁在哪个端口？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '只能确定源 A 的入端口。B 在哪里需要从以 B 为源的后续帧学习，当前对未知 B 执行同 VLAN 内泛洪。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '点对点链路只有两端，无需多站争用。课件中的 POS 用 PPP 在 SONET/SDH 上承载网络层数据；PPP 可通过 LCP 协商链路参数、用 NCP 配置网络层协议。'
      }
    ]
  },
  {
    id: 'q6.3.3-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.3.3',
    tags: [
      'VLAN、MPLS 与数据中心网络'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        79,
        80,
        81,
        82,
        83,
        85,
        86,
        87,
        88,
        89,
        90,
        91,
        92,
        93,
        94
      ]
    },
    stem: [
      {
        type: 'p',
        text: '两台交换机之间只接一条线，怎样保持两个部门各自的二层广播范围？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '在两端配置对应 VLAN，互联端口配置允许这两个 VLAN 的 trunk。接收端根据标签区分广播域，并按各 VLAN 的转发范围处理。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '数据中心通过机架顶交换机及多条上行路径提高机架间吞吐量与冗余，负载均衡器可把请求分配给不同服务器。VLAN 标识广播域，MPLS 标签指导标签交换，两者含义不同。'
      }
    ]
  },
  {
    id: 'q6.4.1-01',
    type: 'short',
    chapterId: 'ch6',
    knowledgeId: 'k6.4.1',
    tags: [
      '综合题：从接入网络到加载网页'
    ],
    difficulty: 'medium',
    source: 'original',
    sourceRef: {
      kind: 'ppt',
      ppt: 'Chapter6',
      slides: [
        96,
        97,
        98,
        99,
        100,
        101,
        102,
        103
      ]
    },
    stem: [
      {
        type: 'p',
        text: '已有有效租约、网关 ARP 和域名缓存，但没有 TCP 连接。按课件模型，取网页前还需要哪一步？'
      }
    ],
    referenceAnswer: [
      {
        type: 'p',
        text: '已有配置和两类地址映射，可以直接向目标地址进行 TCP 三次握手；连接建立后再发送 HTTP 请求。'
      }
    ],
    analysis: [
      {
        type: 'p',
        text: '题目若给出有效 DNS 缓存或已有连接，相应步骤可省略。HTTPS 的 TLS 协商、HTTP/3 的 QUIC 属于不同条件，作答前先固定协议版本与缓存状态。'
      }
    ]
  },
{
  id: 'q2.4.2-09',
  type: 'short',
  chapterId: 'ch2',
  knowledgeId: 'k2.4.2',
  tags: [
    '课件自测'
  ],
  difficulty: 'medium',
  source: 'original',
  sourceRef: {
    kind: 'ppt',
    ppt: 'Chapter2(2)',
    slides: [
      70
    ]
  },
  stem: [
    {
      type: 'p',
      text: '用户发送邮件后收到退信。请按邮件传输的阶段列出可能的故障位置。'
    }
  ],
  referenceAnswer: [
    {
      type: 'p',
      text: '先区分提交失败和投递失败。客户端到发件服务器可能连接或认证失败；服务器间投递可能因 DNS、连接或临时拒收而延迟；收件端可能因邮箱不存在而永久拒收。临时失败通常会重试。'
    }
  ],
  analysis: [
    {
      type: 'p',
      text: '先说明协议当前所在的阶段，再列出该阶段能够观察到的信息。'
    }
  ]
},
{
  id: 'q3.4.6-09',
  type: 'short',
  chapterId: 'ch3',
  knowledgeId: 'k3.4.6',
  tags: [
    '课件自测'
  ],
  difficulty: 'medium',
  source: 'original',
  sourceRef: {
    kind: 'ppt',
    ppt: 'Chapter3',
    slides: [
      48
    ]
  },
  stem: [
    {
      type: 'p',
      text: 'GBN 发送窗口为 5，序号空间为 0 至 1023。接收方正期待 K，分组不乱序。发送窗口的左边界可能在哪里？'
    }
  ],
  referenceAnswer: [
    {
      type: 'p',
      text: '接收方已按序收至 K−1。若这些累计确认都到达发送方，左边界为 K；若最近五个分组均已收而确认均未到，左边界为 K−5。故左边界可取 K−5 至 K，各按模 1024 计算，窗口为从左边界起的连续五个序号。'
    }
  ],
  analysis: [
    {
      type: 'p',
      text: '先说明协议当前所在的阶段，再列出该阶段能够观察到的信息。'
    }
  ]
},
{
  id: 'q3.7.2-09',
  type: 'short',
  chapterId: 'ch3',
  knowledgeId: 'k3.7.2',
  tags: [
    '课件自测'
  ],
  difficulty: 'medium',
  source: 'original',
  sourceRef: {
    kind: 'ppt',
    ppt: 'Chapter3',
    slides: [
      105
    ]
  },
  stem: [
    {
      type: 'p',
      text: '接收窗口为 64 KiB，拥塞窗口为 24 KiB，已有 16 KiB 数据未确认。在简化窗口模型下还能发送多少？谁调节拥塞窗口？'
    }
  ],
  referenceAnswer: [
    {
      type: 'p',
      text: '有效发送上限取两窗口较小值，即 24 KiB；减去在途的 16 KiB，还可发送 8 KiB。接收方通告接收窗口，TCP 发送端维护拥塞窗口。'
    }
  ],
  analysis: [
    {
      type: 'p',
      text: '第 105 页将拥塞窗口的调节主体写成路由器；经典 TCP 的拥塞窗口由发送端维护。'
    }
  ]
},
{
  id: 'q3.6.1-09',
  type: 'short',
  chapterId: 'ch3',
  knowledgeId: 'k3.6.1',
  tags: [
    '课件自测'
  ],
  difficulty: 'medium',
  source: 'original',
  sourceRef: {
    kind: 'ppt',
    ppt: 'Chapter3',
    slides: [
      106
    ]
  },
  stem: [
    {
      type: 'p',
      text: '接入线路的标称速率很高，为什么下载仍慢，甚至长时间等待？'
    }
  ],
  referenceAnswer: [
    {
      type: 'p',
      text: '端到端吞吐量受路径瓶颈、共享流量、接收窗口与拥塞窗口等限制。DNS 查询、连接建立和排队会增加等待；丢失引发重传，持续故障或超时可能使请求失败。应根据所在阶段解释现象。'
    }
  ],
  analysis: [
    {
      type: 'p',
      text: '第 106 页附答描述的是邮件退信，无法解释本页题干中的一般网络访问性能。'
    }
  ]
}
]
