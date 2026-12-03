type Locale = 'zh-CN' | 'en';

export interface Entry {
  name: string;
  description: string;
  status?: string;
  links?: { label: string; url: string }[];
}

export const entries: Record<Locale, Entry[]> = {
  'zh-CN': [
    {
      "name": "Personal Agent",
      "description": "本地个人 Agent，支持持续任务、可选对话记忆和工具，提供网页工作台与命令行。",
      "links": [
        {
          "label": "源码",
          "url": "https://github.com/ledshic/qq-ai-companion"
        }
      ]
    },
    {
      "name": "Rimesh",
      "description": "面向 RimWorld 多人联机的点对点虚拟局域网实验。",
      "links": [
        {
          "label": "源码",
          "url": "https://github.com/ledshic/Rimesh"
        }
      ]
    },
    {
      "name": "Video2GIF",
      "description": "把视频转成 GIF 的跨平台桌面工具，支持裁剪、输出设置和适合聊天分享的预设。",
      "links": [
        {
          "label": "源码",
          "url": "https://github.com/ledshic/video2gif"
        }
      ]
    },
    {
      "name": "Mixed Talent Jobs",
      "description": "Barotrauma 模组实验，在职业之间组合天赋树，提供简中和英文。",
      "links": [
        {
          "label": "源码",
          "url": "https://github.com/ledshic/MixedTalentJobs"
        }
      ]
    },
    {
      "name": "Bannerlord 模组系列",
      "description": "一组《骑马与砍杀 II：霸主》便利性模组，覆盖部队、家族、定居点与角色管理。弹药拾取和天赋工具也保留原仓库链接。",
      "links": [
        {
          "label": "部队管理",
          "url": "https://github.com/ledshic/TroopManagerEnhanced"
        },
        {
          "label": "家族管理",
          "url": "https://github.com/ledshic/ClanManagerEnhanced"
        },
        {
          "label": "定居点管理",
          "url": "https://github.com/ledshic/SettlementManagerEnhanced"
        },
        {
          "label": "角色管理",
          "url": "https://github.com/ledshic/HeroManagerEnhanced"
        },
        {
          "label": "自动拾取弹药",
          "url": "https://github.com/ledshic/AutoAmmoPickup"
        },
        {
          "label": "天赋工具",
          "url": "https://github.com/ledshic/gimeallperks"
        }
      ]
    }
  ],
  en: [
    {
      "name": "Personal Agent",
      "description": "A local personal agent for persistent tasks, with optional conversation memory and tools, a web workbench, and a CLI.",
      "links": [
        {
          "label": "Source",
          "url": "https://github.com/ledshic/qq-ai-companion"
        }
      ]
    },
    {
      "name": "Rimesh",
      "description": "A peer-to-peer virtual LAN experiment for RimWorld multiplayer.",
      "links": [
        {
          "label": "Source",
          "url": "https://github.com/ledshic/Rimesh"
        }
      ]
    },
    {
      "name": "Video2GIF",
      "description": "A cross-platform video-to-GIF desktop tool with cropping, output settings, and presets for chat.",
      "links": [
        {
          "label": "Source",
          "url": "https://github.com/ledshic/video2gif"
        }
      ]
    },
    {
      "name": "Mixed Talent Jobs",
      "description": "A bilingual Barotrauma mod experiment that mixes talent trees across jobs.",
      "links": [
        {
          "label": "Source",
          "url": "https://github.com/ledshic/MixedTalentJobs"
        }
      ]
    },
    {
      "name": "Bannerlord Mod Series",
      "description": "A series of Mount & Blade II: Bannerlord quality-of-life mods for troops, clans, settlements, and heroes, with links to the standalone ammo and perk tools.",
      "links": [
        {
          "label": "Troop Manager",
          "url": "https://github.com/ledshic/TroopManagerEnhanced"
        },
        {
          "label": "Clan Manager",
          "url": "https://github.com/ledshic/ClanManagerEnhanced"
        },
        {
          "label": "Settlement Manager",
          "url": "https://github.com/ledshic/SettlementManagerEnhanced"
        },
        {
          "label": "Hero Manager",
          "url": "https://github.com/ledshic/HeroManagerEnhanced"
        },
        {
          "label": "Auto Ammo Pickup",
          "url": "https://github.com/ledshic/AutoAmmoPickup"
        },
        {
          "label": "Perk Tool",
          "url": "https://github.com/ledshic/gimeallperks"
        }
      ]
    }
  ],
};
