// 国际化翻译配置

// 定义翻译结构类型
interface TranslationStructure {
  fontFamily: {
    title: string;
    brand: string;
  };
  scene1: {
    line1: string;
    line2: string;
    taglinePrefix: string;
    rollingWords: readonly string[];
  };
  scene2: {
    title: string;
  };
  scene3: {
    title: string;
    promptLine1: string;
    promptHighlight: string;
    promptLine2: string;
  };
  scene4: {
    title: string;
    disclaimer: string;
  };
  scene5: {
    title: string;
    agentChat1: string;
    agentChat2: string;
  };
  scene6: {
    title: string;
    features: readonly { en: string; label: string }[];
  };
  scene7: {
    cta: string;
    disclaimer: string;
  };
}

export const translations: Record<'zh' | 'en', TranslationStructure> = {
  zh: {
    // 字体配置
    fontFamily: {
      title: '"Noto Sans SC", sans-serif',
      brand: '"Orbitron", sans-serif',
    },
    // Scene 1: Inspiration
    scene1: {
      line1: '启发您的',
      line2: '投资灵感',
      taglinePrefix: '洞见资讯 · 研创策略 · 捕捉',
      rollingWords: ['市场资讯', '突发事件', 'AI预警', 'Alpha'],
    },
    // Scene 2: Insights
    scene2: {
      title: '实时洞见前沿资讯和研究报告',
    },
    // Scene 3: Strategy
    scene3: {
      title: '对话式启发研创AI策略',
      promptLine1: '"创建一个低风险的',
      promptHighlight: 'BTC 均线策略',
      promptLine2: '周期为1小时..."',
    },
    // Scene 4: Backtest
    scene4: {
      title: '回测智能体快速评估策略效果',
      disclaimer: '* 模拟回测数据仅供研究学习，不构成投资建议',
    },
    // Scene 5: Arena
    scene5: {
      title: '多智能体模拟交易，同场竞技。',
      agentChat1: 'BTC处于布林带收口区域，RSI中性...',
      agentChat2: '市场情绪恐慌，建议观望...',
    },
    // Scene 6: Avatar
    scene6: {
      title: '专属分析师智能体',
      features: [
        { en: '24/7 ACTIVE', label: '7x24小时在线' },
        { en: 'HYPER DECODING', label: '快速生成分析报告' },
        { en: 'AUTO EXECUTION', label: '智能辅助任务执行' },
      ],
    },
    // Scene 7: Outro
    scene7: {
      cta: '立即预约体验',
      disclaimer: '内容由AI生成，仅供研究学习，不构成投资建议。',
    },
  },
  en: {
    // Font configuration
    fontFamily: {
      title: '"Montserrat", sans-serif',
      brand: '"Orbitron", sans-serif',
    },
    // Scene 1: Inspiration
    scene1: {
      line1: 'Inspire Your',
      line2: 'Investment',
      taglinePrefix: 'Insights · Strategy · Capture',
      rollingWords: ['Market News', 'Breaking Events', 'AI Alerts', 'Alpha'],
    },
    // Scene 2: Insights
    scene2: {
      title: 'Real-time Insights on Cutting-edge News & Research',
    },
    // Scene 3: Strategy
    scene3: {
      title: 'Conversational AI Strategy Creation',
      promptLine1: '"Create a low-risk',
      promptHighlight: 'BTC moving average',
      promptLine2: 'strategy with 1H timeframe..."',
    },
    // Scene 4: Backtest
    scene4: {
      title: 'Backtest Agent: Rapid Strategy Evaluation',
      disclaimer: '* Simulated backtest data for research purposes only, not investment advice',
    },
    // Scene 5: Arena
    scene5: {
      title: 'Multi-Agent Simulated Trading Arena',
      agentChat1: 'BTC in Bollinger squeeze, RSI neutral...',
      agentChat2: 'Market sentiment fearful, suggest hold...',
    },
    // Scene 6: Avatar
    scene6: {
      title: 'Your Dedicated AI Analyst Agent',
      features: [
        { en: '24/7 ACTIVE', label: 'Always Online' },
        { en: 'HYPER DECODING', label: 'Rapid Analysis Reports' },
        { en: 'AUTO EXECUTION', label: 'Smart Task Automation' },
      ],
    },
    // Scene 7: Outro
    scene7: {
      cta: 'Book a Demo Now',
      disclaimer: 'AI-generated content for research purposes only, not investment advice.',
    },
  },
};

export type Locale = keyof typeof translations;
export type TranslationSet = TranslationStructure;
