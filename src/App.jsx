import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowsDownUp,
  Bell,
  CalendarBlank,
  CaretDown,
  CaretLeft,
  CaretRight,
  Check,
  CheckCircle,
  ClockCounterClockwise,
  Copy,
  DownloadSimple,
  Eraser,
  Eye,
  FileVideo,
  FolderOpen,
  House,
  ImageSquare,
  Info,
  Layout,
  ListChecks,
  MagicWand,
  MagnifyingGlass,
  Microphone,
  PaintBrush,
  Play,
  Plus,
  Repeat,
  SlidersHorizontal,
  Sparkle,
  SpinnerGap,
  SquaresFour,
  TextT,
  UploadSimple,
  UserCircle,
  VideoCamera,
  WarningCircle,
  Waveform,
  X,
  XCircle,
  Trash,
} from '@phosphor-icons/react';

const assetPath = (fileName) => `${import.meta.env.BASE_URL}assets/${fileName}`;

const furnitureAssets = {
  chair: assetPath('tool-smart-replace.png'),
  room: assetPath('tool-style-scene.png'),
  cabinet: assetPath('tool-white-background.png'),
  presenter: assetPath('furniture-presenter.png'),
};

const imageTools = [
  { id: 'inpaint', name: '局部重绘', short: '只改需要调整的区域', desc: '涂抹选区后精准修改画面，保留家具主体、构图与光影。', icon: PaintBrush, image: furnitureAssets.chair, tag: 'P0' },
  { id: 'smart-replace', name: '智能替换', short: '材质 · 人物 · 产品', desc: '替换面料、木材或家具单品，同时保持轮廓、透视和环境光。', icon: Repeat, image: furnitureAssets.chair, tag: '热门' },
  { id: 'scene', name: '风格迁移', short: '一张家具图迁移多种空间风格', desc: '参考目标风格图，迁移现代、侘寂、奶油等空间氛围。', icon: Sparkle, image: furnitureAssets.room, tag: '主推' },
  { id: 'white-bg', name: '白底图生成', short: '电商标准家具图快速交付', desc: '自动抠图、修边并生成带自然接地阴影的家具商品图。', icon: ImageSquare, image: furnitureAssets.cabinet, tag: 'P1' },
  { id: 'aplus', name: 'A+ 排版生成', short: '从文案到模块化家具详情页', desc: '根据卖点文案与家具素材生成可编辑的详情页模块。', icon: Layout, image: furnitureAssets.cabinet, tag: 'P2' },
];

const videoTools = [
  { id: 'video-replace', name: '视频智能替换', short: '替换家具、材质或出镜人物', desc: '定位视频中的目标对象，生成稳定替换预览后再输出完整视频。', icon: VideoCamera, image: furnitureAssets.room, tag: '主推' },
  { id: 'storyboard', name: '文案生成分镜', short: '把家具卖点拆成可编辑镜头', desc: '按渠道、时长和风格生成家具营销分镜，支持单镜头重生成。', icon: ListChecks, image: furnitureAssets.room, tag: 'P0' },
  { id: 'presenter', name: '一键口播', short: '家具画面 · 文案 · 声音一次完成', desc: '用家具素材和多语言文案快速生成商品口播视频。', icon: Waveform, image: furnitureAssets.chair, tag: 'P0' },
  { id: 'subtitle', name: '去字幕 / 水印', short: '框选干扰区域并自然修复', desc: '智能识别或手动涂抹字幕与水印，保留原视频时长与音轨。', icon: TextT, image: furnitureAssets.room, tag: 'P0' },
  { id: 'lip-sync', name: '对口型', short: '新文案与人物嘴型同步', desc: '上传家具口播视频，通过文案或配音生成自然嘴型。', icon: UserCircle, image: furnitureAssets.chair, tag: 'P0' },
];

const allTools = [...videoTools, ...imageTools];

const promptTemplates = [
  {
    id: 'material-replace',
    type: 'image',
    name: '材质替换',
    description: '保留家具结构，仅替换目标材质',
    image: furnitureAssets.chair,
    height: 250,
    prompt: '将画面中家具的软包材质替换为米白色羊羔绒，保留原有实木框架、产品轮廓、透视关系与环境光影，材质纹理自然清晰。',
  },
  {
    id: 'object-replace',
    type: 'image',
    name: '物品替换',
    description: '替换家具单品并保持空间关系',
    image: furnitureAssets.room,
    height: 310,
    prompt: '将客厅中的茶几替换为上传的实木茶几，保持原始空间构图、摆放位置、透视比例和光照方向，确保接触阴影真实自然。',
  },
  {
    id: 'person-replace',
    type: 'image',
    name: '人物替换',
    description: '替换出镜人物并保留动作姿态',
    image: furnitureAssets.presenter,
    height: 275,
    prompt: '将画面中的人物替换为目标人物，保留原人物的动作、姿态、镜头视角与遮挡关系，人物肤色、服装和场景光线协调自然。',
  },
  {
    id: 'background-replace',
    type: 'image',
    name: '背景替换',
    description: '让家具进入新的真实空间',
    image: furnitureAssets.cabinet,
    height: 235,
    prompt: '保留家具主体完整不变，将背景替换为明亮的现代原木风客厅，空间简洁、自然采光充足，并生成符合家具落地位置的真实阴影。',
  },
  {
    id: 'scene-generate',
    type: 'image',
    name: '场景生成',
    description: '根据产品图生成商业场景',
    image: furnitureAssets.room,
    height: 285,
    prompt: '以目标家具为视觉主体，生成一张现代自然风家居场景图。家具结构与材质保持准确，空间留白克制，光影柔和，适合电商首页与社交媒体传播。',
  },
  {
    id: 'product-retouch',
    type: 'image',
    name: '商品精修',
    description: '优化细节与质感，不改变产品',
    image: furnitureAssets.cabinet,
    height: 220,
    prompt: '精修这张家具商品图：清理瑕疵与杂色，增强实木纹理和五金细节，校正边缘与色彩，保持产品结构、颜色和比例不变。',
  },
  {
    id: 'style-transfer',
    type: 'image',
    name: '风格迁移',
    description: '迁移空间风格与氛围',
    image: furnitureAssets.room,
    height: 300,
    prompt: '将当前空间迁移为现代侘寂风，使用自然暖灰、原木与柔和漫射光，保留家具主体、空间结构、镜头构图与真实尺度。',
  },
  {
    id: 'inpaint-template',
    type: 'image',
    name: '局部重绘',
    description: '只修改选中的局部区域',
    image: furnitureAssets.chair,
    height: 235,
    prompt: '仅重绘选中区域，将座椅靠包调整为浅灰色亚麻材质。未选中的家具结构、木纹、背景、构图和光影必须保持不变。',
  },
  {
    id: 'outpaint',
    type: 'image',
    name: '构图扩展',
    description: '扩展画面并延续原有空间',
    image: furnitureAssets.room,
    height: 260,
    prompt: '向画面左右扩展构图，延续原有室内空间、墙面、地面与自然光线，补充少量协调软装，保持家具主体位置与比例不变。',
  },
  {
    id: 'product-scene',
    type: 'image',
    name: '商品场景应用',
    description: '将白底商品自然放入场景',
    image: furnitureAssets.cabinet,
    height: 300,
    prompt: '将上传的家具白底图自然放置在目标客厅场景中，匹配透视、比例、色温与光照方向，生成真实接地阴影，并保持产品外观准确。',
  },
  {
    id: 'video-person',
    type: 'video',
    name: '人物替换',
    description: '稳定替换视频中的出镜人物',
    image: furnitureAssets.presenter,
    height: 300,
    prompt: '将视频中的出镜人物替换为目标人物，保持原视频动作、表情、镜头运动和口型节奏，确保人物在连续帧中稳定一致。',
  },
  {
    id: 'selling-video',
    type: 'video',
    name: '卖点视频生成',
    description: '把产品卖点转为短视频脚本',
    image: furnitureAssets.room,
    height: 235,
    prompt: '根据“北美FAS级橡木、圆润边角、稳固承重”三个卖点，生成一支15秒家具营销短视频：包含空间开场、材质特写、结构细节和完整产品收尾。',
  },
  {
    id: 'product-video',
    type: 'video',
    name: '商品展示视频',
    description: '多角度展示家具产品细节',
    image: furnitureAssets.cabinet,
    height: 270,
    prompt: '生成一支10秒家具商品展示视频，镜头从正面缓慢环绕到45度侧面，突出木纹、柜门与五金细节，背景简洁，运镜平稳。',
  },
  {
    id: 'scene-video',
    type: 'video',
    name: '场景视频生成',
    description: '让静态家具场景自然动起来',
    image: furnitureAssets.room,
    height: 315,
    prompt: '将家具场景生成8秒氛围视频：清晨阳光缓慢移动，窗帘轻微摆动，镜头平稳向前推进，家具主体保持稳定不变。',
  },
  {
    id: 'image-to-video',
    type: 'video',
    name: '图片转视频',
    description: '从单张图片生成自然动态',
    image: furnitureAssets.chair,
    height: 245,
    prompt: '将当前家具图片生成5秒视频，镜头轻微横移并逐步靠近产品细节，保持家具形态、材质和背景结构稳定，运动自然无畸变。',
  },
  {
    id: 'camera-motion',
    type: 'video',
    name: '运镜生成',
    description: '快速获得商业化镜头运动',
    image: furnitureAssets.room,
    height: 285,
    prompt: '为当前家居场景生成一段从全景到产品特写的电影感运镜，先缓慢推近，再轻微向右环绕，画面稳定，空间比例真实。',
  },
];

const tasks = [
  {
    id: '20260828142108', title: '北美站橡木沙发视频替换', tool: '视频智能替换', toolId: 'video-replace', status: '生成中', progress: 68,
    submittedAt: '2026-08-28 14:21:08', completedAt: '--', duration: '已运行 02:18', image: furnitureAssets.room, resultCount: 0,
    brief: '将原视频中的布艺沙发替换为目标橡木沙发，保持镜头运动、人物动作、遮挡关系和自然光不变。',
    model: '视频生成增强版', ratio: '16:9', quality: '1080P', videoDuration: '15 秒', audio: '生成音频',
  },
  {
    id: '20260828115642', title: '客厅口播字幕清理', tool: '去字幕 / 水印', toolId: 'subtitle', status: '已完成', progress: 100,
    submittedAt: '2026-08-28 11:56:42', completedAt: '2026-08-28 12:00:16', duration: '03:34', image: furnitureAssets.presenter, resultCount: 1,
    brief: '移除画面底部的双语字幕，保留人物、家具主体、原视频时长和音轨。',
    model: '画面智能修复', ratio: '原始比例', quality: '1080P', videoDuration: '15 秒', audio: '保留原音轨',
  },
  {
    id: '20260827170419', title: '餐边柜材质替换短片', tool: '视频智能替换', toolId: 'video-replace', status: '已完成', progress: 100,
    submittedAt: '2026-08-27 17:04:19', completedAt: '2026-08-27 17:11:53', duration: '07:34', image: furnitureAssets.cabinet, resultCount: 2,
    brief: '将餐边柜门板替换为北美黑胡桃材质，保留柜体尺寸、五金、镜头节奏和环境光。',
    model: '视频生成增强版', ratio: '16:9', quality: '4K', videoDuration: '10 秒', audio: '不生成音频',
  },
  {
    id: '20260827152307', title: '产品片角标水印移除', tool: '去字幕 / 水印', toolId: 'subtitle', status: '失败', progress: 46,
    submittedAt: '2026-08-27 15:23:07', completedAt: '2026-08-27 15:25:12', duration: '02:05', image: furnitureAssets.chair, resultCount: 0,
    brief: '移除右上角品牌角标，保持产品边缘和背景纹理自然连续。',
    model: '画面智能修复', ratio: '原始比例', quality: '1080P', videoDuration: '08 秒', audio: '保留原音轨',
    error: '选区覆盖主体边缘，无法稳定完成连续帧修复。', errorCode: 'VIDEO_INPAINT_MASK_204',
  },
  {
    id: '20260826103533', title: '展厅人物替换', tool: '视频智能替换', toolId: 'video-replace', status: '已完成', progress: 100,
    submittedAt: '2026-08-26 10:35:33', completedAt: '2026-08-26 10:43:41', duration: '08:08', image: furnitureAssets.presenter, resultCount: 1,
    brief: '将展厅讲解人物替换为目标人物，保持动作、表情、构图与灯光一致。',
    model: '视频生成增强版', ratio: '9:16', quality: '1080P', videoDuration: '10 秒', audio: '生成音频',
  },
  {
    id: '20260825180955', title: '竖版商品视频字幕清理', tool: '去字幕 / 水印', toolId: 'subtitle', status: '已完成', progress: 100,
    submittedAt: '2026-08-25 18:09:55', completedAt: '2026-08-25 18:13:03', duration: '03:08', image: furnitureAssets.room, resultCount: 1,
    brief: '连续识别并移除视频下方促销字幕，保留原始音轨。',
    model: '画面智能修复', ratio: '9:16', quality: '1080P', videoDuration: '15 秒', audio: '保留原音轨',
  },
];

const materialLibrary = [
  { id: 'material', name: '材质素材库', groups: [
    { id: 'wood', name: '实木', items: ['北美黑胡桃', '白橡木', '红橡木', '樱桃木'] },
    { id: 'fabric', name: '软包', items: ['米白羊羔绒', '浅灰亚麻', '焦糖皮革', '雾蓝绒布'] },
    { id: 'metal', name: '金属', items: ['哑光黑钢', '拉丝黄铜', '银色铝材', '古铜金属'] },
  ] },
  { id: 'person', name: '人物素材库', groups: [
    { id: 'china', name: '中国人', items: ['自然女声主播', '年轻男模', '居家女性', '商务男性'] },
    { id: 'europe', name: '欧美人物', items: ['美国家庭女性', '法国男模', '北欧女性', '英国男性'] },
    { id: 'asia', name: '亚洲人物', items: ['日本女性', '韩国男性', '东南亚女性', '亲子家庭'] },
  ] },
  { id: 'product', name: '产品素材库（白底图）', groups: [
    { id: 'sofa', name: '沙发', items: ['实木布艺沙发', '羊羔绒单椅', '模块沙发', '双人沙发'] },
    { id: 'table', name: '桌几', items: ['橡木餐桌', '圆形边几', '升降茶几', '书桌'] },
    { id: 'cabinet', name: '柜类', items: ['餐边柜', '电视柜', '鞋柜', '斗柜'] },
  ] },
];

const stylePresets = [
  { name: '现代简约', image: furnitureAssets.room },
  { name: '现代极简', image: furnitureAssets.cabinet },
  { name: '现代轻奢', image: furnitureAssets.chair },
  { name: '质感轻奢', image: furnitureAssets.room },
  { name: '港式轻奢', image: furnitureAssets.cabinet },
  { name: '意式轻奢', image: furnitureAssets.chair },
  { name: '现代侘寂', image: furnitureAssets.room },
  { name: '奶油风格', image: furnitureAssets.chair },
  { name: '中古风格', image: furnitureAssets.cabinet },
];

const voicePresets = [
  { name: '温柔姐姐', meta: '女声 · 亲和', image: furnitureAssets.presenter },
  { name: '阳光少年', meta: '男声 · 活力', image: furnitureAssets.chair },
  { name: '品牌女声', meta: '女声 · 专业', image: furnitureAssets.presenter },
  { name: '沉稳男声', meta: '男声 · 可信', image: furnitureAssets.cabinet },
  { name: '自然少女', meta: '女声 · 清新', image: furnitureAssets.presenter },
  { name: '新闻播报', meta: '男声 · 正式', image: furnitureAssets.chair },
];

function NavButton({ icon: Icon, label, active, badge, onClick }) {
  return (
    <button className={`nav-button ${active ? 'active' : ''}`} onClick={onClick}>
      <Icon size={19} weight={active ? 'fill' : 'regular'} />
      <span>{label}</span>
      {badge && <span className="nav-badge">{badge}</span>}
    </button>
  );
}

function Sidebar({ currentTool, isHome, isTasks, onHome, onTool, onTasks, notify }) {
  const [imageOpen, setImageOpen] = useState(true);
  const [videoOpen, setVideoOpen] = useState(true);

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark"><Sparkle size={21} weight="fill" /></span>
        <div><strong>源氏木语</strong><span>LINGXI AIGC</span></div>
      </div>
      <nav className="side-nav">
        <NavButton icon={House} label="首页" active={isHome} onClick={onHome} />
        <NavButton icon={ListChecks} label="任务管理" badge="3" active={isTasks} onClick={onTasks} />
        <p className="nav-caption">创作工具</p>
        <button className={`nav-button nav-parent ${imageTools.some((item) => item.id === currentTool?.id) ? 'parent-active' : ''}`} onClick={() => setImageOpen(!imageOpen)}>
          <ImageSquare size={19} /><span>图像创作</span>{imageOpen ? <CaretDown size={15} /> : <CaretRight size={15} />}
        </button>
        {imageOpen && <div className="subnav">{imageTools.map((tool) => <button className={currentTool?.id === tool.id ? 'active' : ''} key={tool.id} onClick={() => onTool(tool)}>{tool.name}</button>)}</div>}
        <button className={`nav-button nav-parent ${videoTools.some((item) => item.id === currentTool?.id) ? 'parent-active' : ''}`} onClick={() => setVideoOpen(!videoOpen)}>
          <VideoCamera size={19} /><span>视频创作</span>{videoOpen ? <CaretDown size={15} /> : <CaretRight size={15} />}
        </button>
        {videoOpen && <div className="subnav">{videoTools.map((tool) => <button className={currentTool?.id === tool.id ? 'active' : ''} key={tool.id} onClick={() => onTool(tool)}>{tool.name}</button>)}</div>}
      </nav>
      <div className="sidebar-bottom">
        <NavButton icon={FolderOpen} label="资源中心" onClick={() => notify('已进入资源中心预览')} />
        <NavButton icon={SlidersHorizontal} label="设置" onClick={() => notify('已进入设置预览')} />
        <div className="user-card"><UserCircle size={32} weight="duotone" /><div><strong>吴凡</strong><span>跨境运营</span></div><CaretRight size={15} /></div>
      </div>
    </aside>
  );
}

function ToolCard({ tool, onOpen }) {
  const Icon = tool.icon;
  return (
    <article className="tool-card" onClick={() => onOpen(tool)} tabIndex="0" onKeyDown={(event) => event.key === 'Enter' && onOpen(tool)}>
      <div className="tool-image-wrap">
        <img src={tool.image} alt={`${tool.name}家具效果示例`} />
        <span className="tool-tag">{tool.tag}</span>
        <span className="tool-icon"><Icon size={20} weight="duotone" /></span>
      </div>
      <div className="tool-copy">
        <div><h3>{tool.name}</h3><p>{tool.short}</p></div>
        <span className="round-arrow"><ArrowRight size={17} /></span>
      </div>
    </article>
  );
}

function Topbar({ query, setQuery, notify }) {
  return (
    <header className="topbar">
      <div><p>LINGXI WORKSPACE</p><h1>上午好，吴凡</h1></div>
      <div className="top-actions">
        <label className="global-search"><MagnifyingGlass size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索创作工具" /><kbd>⌘ K</kbd></label>
        <button className="icon-button notification" onClick={() => notify('暂无新通知')} aria-label="通知"><Bell size={20} /><i /></button>
      </div>
    </header>
  );
}

function HomePage({ notify }) {
  const [activeType, setActiveType] = useState('image');
  const [query, setQuery] = useState('');
  const [prompt, setPrompt] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [agentMode, setAgentMode] = useState('Agent 模式');
  const [modeOpen, setModeOpen] = useState(false);
  const [hasUpload, setHasUpload] = useState(false);

  const visibleTemplates = useMemo(() => promptTemplates.filter((item) => {
    const keyword = query.trim();
    return item.type === activeType && (!keyword || `${item.name}${item.description}${item.prompt}`.includes(keyword));
  }), [activeType, query]);

  const applyTemplate = (template) => {
    setSelectedTemplate(template.id);
    setPrompt(template.prompt);
    setAgentMode(template.type === 'video' ? '视频生成' : '图片生成');
    requestAnimationFrame(() => {
      document.querySelector('.agent-composer textarea')?.focus();
      document.querySelector('.agent-home-title')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    notify(`已填入「${template.name}」提示词`);
  };

  const sendPrompt = () => {
    if (!prompt.trim()) {
      notify('请先输入创作需求或选择一个场景模板');
      return;
    }
    notify(`已提交 ${agentMode} 创作任务`);
  };

  return (
    <main className="main-content agent-home">
      <div className="agent-home-inner">
        <h1 className="agent-home-title">开启你的设计！</h1>

        <section className="agent-composer" aria-label="AI 创作对话框">
          <div className="agent-composer-input">
            <button
              className={`composer-upload ${hasUpload ? 'has-file' : ''}`}
              onClick={() => setHasUpload(!hasUpload)}
              aria-label={hasUpload ? '移除参考素材' : '上传图片或视频'}
              title={hasUpload ? '点击移除示例素材' : '上传图片或视频'}
            >
              {hasUpload ? <img src={furnitureAssets.room} alt="已上传的家具参考素材" /> : <Plus size={24} />}
            </button>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="输入想法、脚本或上传参考；点击下方场景可自动填入模板提示词"
              aria-label="创作需求"
            />
          </div>

          <footer className="agent-composer-footer">
            <div className="composer-tools">
              <div className="agent-mode-select">
                <button className="agent-mode-button" onClick={() => setModeOpen(!modeOpen)} aria-expanded={modeOpen}>
                  <Sparkle size={15} weight="fill" />{agentMode}<CaretDown size={13} />
                </button>
                {modeOpen && (
                  <div className="agent-mode-menu">
                    {['Agent 模式', '图片生成', '视频生成'].map((mode) => (
                      <button key={mode} className={agentMode === mode ? 'active' : ''} onClick={() => { setAgentMode(mode); setModeOpen(false); }}>
                        {mode}{agentMode === mode && <Check size={14} weight="bold" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="composer-tool-button" onClick={() => notify('Agent 将自动选择合适的创作能力')}><ListChecks size={15} />自动</button>
              <button className="composer-tool-button" onClick={() => notify('技能面板为交互预览')}><SlidersHorizontal size={15} />技能</button>
              <button className="composer-tool-button compact" onClick={() => setPrompt((value) => `${value}${value ? ' ' : ''}@素材库 `)} aria-label="引用素材库">@</button>
            </div>
            <div className="composer-submit">
              <button className="voice-input-button" onClick={() => notify('语音输入为交互预览')} aria-label="语音输入"><Microphone size={20} /></button>
              <button className={`send-prompt-button ${prompt.trim() ? 'ready' : ''}`} onClick={sendPrompt} aria-label="发送创作需求"><ArrowRight size={19} weight="bold" /></button>
            </div>
          </footer>
        </section>

        <section className="prompt-template-section" aria-label="场景提示词模板">
          <header className="prompt-template-toolbar">
            <div className="prompt-type-tabs">
              <button className={activeType === 'image' ? 'active' : ''} onClick={() => setActiveType('image')}>图片</button>
              <button className={activeType === 'video' ? 'active' : ''} onClick={() => setActiveType('video')}>视频</button>
            </div>
            <label className="prompt-template-search"><MagnifyingGlass size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索场景模板" /></label>
          </header>

          {visibleTemplates.length ? (
            <div className="prompt-template-grid">
              {visibleTemplates.map((template) => (
                <button
                  key={template.id}
                  className={`prompt-template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                  onClick={() => applyTemplate(template)}
                  aria-pressed={selectedTemplate === template.id}
                >
                  <span className="prompt-template-image" style={{ '--template-height': `${template.height}px` }}>
                    <img src={template.image} alt={`${template.name}家具场景示例`} />
                    {template.type === 'video' && <i><Play size={15} weight="fill" /></i>}
                  </span>
                  <span className="prompt-template-copy"><b>{template.name}</b><small>{template.description}</small></span>
                </button>
              ))}
            </div>
          ) : (
            <div className="prompt-empty-state"><MagnifyingGlass size={28} /><b>没有找到相关模板</b><span>换一个关键词试试</span></div>
          )}
        </section>
      </div>
    </main>
  );
}

function UploadPanel({ uploaded, setUploaded, multiple = true, label = '添加家具图片', formats = 'JPG / PNG', uploadedLabel = '已添加 2 张家具素材', uploadedFiles = 'living-room.jpg · oak-chair.jpg' }) {
  return (
    <button className={`upload-panel ${uploaded ? 'uploaded' : ''}`} onClick={() => setUploaded(true)}>
      {uploaded ? <Check size={22} weight="bold" /> : <Plus size={24} />}
      <strong>{uploaded ? uploadedLabel : label}</strong>
      <span>{uploaded ? uploadedFiles : `${multiple ? '支持多图上传，' : ''}${formats}，单个文件不超过 200 MB`}</span>
    </button>
  );
}

function ManagedUploadPanel({ uploaded, setUploaded, kind = 'video', label, fileName, sequenceLabel }) {
  const isVideo = kind === 'video';
  const Icon = isVideo ? VideoCamera : ImageSquare;
  const labelPrefix = sequenceLabel.replace(/\s*\d+$/, '');
  const [files, setFiles] = useState(() => uploaded ? [{ id: `${kind}-1`, name: fileName }] : []);
  const [dragIndex, setDragIndex] = useState(null);

  const commitFiles = (nextFiles) => {
    setFiles(nextFiles);
    setUploaded(nextFiles.length > 0);
  };

  const addFile = () => {
    if (files.length >= 9) return;
    const nextIndex = files.length + 1;
    const extension = isVideo ? 'mp4' : nextIndex % 2 === 0 ? 'png' : 'mp4';
    const nextName = nextIndex === 1 ? fileName : `${isVideo ? 'living-room-angle' : 'target-reference'}-${String(nextIndex).padStart(2, '0')}.${extension}`;
    commitFiles([...files, { id: `${kind}-${Date.now()}-${nextIndex}`, name: nextName }]);
  };

  const moveFile = (fromIndex, toIndex) => {
    if (fromIndex === null || fromIndex === toIndex) return;
    const nextFiles = [...files];
    const [moved] = nextFiles.splice(fromIndex, 1);
    nextFiles.splice(toIndex, 0, moved);
    commitFiles(nextFiles);
    setDragIndex(null);
  };

  return (
    <div
      className={`managed-upload ${uploaded ? 'uploaded' : ''}`}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => { event.preventDefault(); if (!files.length) addFile(); }}
    >
      {!files.length ? (
        <button onClick={addFile}>
          <span><UploadSimple size={20} /></span>
          <b>{label}</b>
          <small>点击或拖拽上传 · {isVideo ? 'MP4 / MOV' : 'JPG / PNG / MP4 / MOV'}</small>
          <em>单框最多 9 个文件</em>
        </button>
      ) : (
        <>
          <div className="managed-file-list">
            {files.map((file, index) => (
              <div
                className={`managed-file-row ${dragIndex === index ? 'dragging' : ''}`}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragEnd={() => setDragIndex(null)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => { event.preventDefault(); event.stopPropagation(); moveFile(dragIndex, index); }}
                key={file.id}
              >
                <button className="managed-drag-handle" aria-label={`拖动调整${labelPrefix} ${index + 1}顺序`}><ArrowsDownUp size={13} /></button>
                <span className="managed-file-thumb"><img src={isVideo ? (index % 2 ? furnitureAssets.chair : furnitureAssets.room) : (index % 2 ? furnitureAssets.chair : furnitureAssets.cabinet)} alt={`${labelPrefix} ${index + 1}素材缩略图`} /><i><Icon size={13} weight="fill" /></i></span>
                <span className="managed-file-copy"><b>{labelPrefix} {index + 1}</b><small>{file.name}</small><em>{isVideo ? '00:15 · 1080P' : file.name.endsWith('.mp4') ? '00:10 · 1080P' : '1920 × 1080'}</em></span>
                <span className="managed-file-actions"><button onClick={() => commitFiles(files.filter((_, itemIndex) => itemIndex !== index))} aria-label={`删除${labelPrefix} ${index + 1}`}><Trash size={14} /></button><button onClick={() => commitFiles(files.map((item, itemIndex) => itemIndex === index ? { ...item, name: fileName } : item))}>替换</button></span>
              </div>
            ))}
          </div>
          <button className="managed-add-more" disabled={files.length >= 9} onClick={addFile}><Plus size={13} weight="bold" />{files.length >= 9 ? '已达到 9 个素材上限' : `继续添加素材 · ${files.length}/9`}</button>
          <p className="managed-sort-hint"><ArrowsDownUp size={12} />按住素材卡片拖动，可自由调整生成顺序</p>
        </>
      )}
    </div>
  );
}

function StepLabel({ number, title, description }) {
  return <div className="panel-label"><span>{number}</span><div><b>{title}</b><small>{description}</small></div></div>;
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <button className="toggle-row" onClick={() => onChange(!checked)} role="switch" aria-checked={checked}>
      <span><b>{label}</b><small>{description}</small></span>
      <i className={checked ? 'on' : ''}><em /></i>
    </button>
  );
}

function SelectionModePicker({ value, onChange }) {
  const modes = [
    { name: '智能选区', icon: MagicWand, tip: '点击主体自动识别' },
    { name: '涂抹选择', icon: PaintBrush, tip: '画笔精细涂抹范围' },
    { name: '套索选择', icon: SquaresFour, tip: '自由圈选不规则区域' },
  ];
  return <div className="selection-mode-grid">{modes.map(({ name, icon: Icon, tip }) => <button className={value === name ? 'active' : ''} onClick={() => onChange(name)} key={name}><Icon size={17} weight="duotone" /><b>{name}</b><small>{tip}</small></button>)}</div>;
}

function MaterialLibraryMenu({ value, onOpen, displayOnly = false }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="material-library-menu">
      <button className="library-menu-head" onClick={() => setExpanded(!expanded)}><span><FolderOpen size={16} />素材库{displayOnly && <small>规划入口</small>}</span>{expanded ? <CaretDown size={15} /> : <CaretRight size={15} />}</button>
      {expanded && <div className="library-level-one">{materialLibrary.map((section) => <div className="library-section" key={section.id}>
        <strong>{section.name}</strong>
        <div>{section.groups.map((group) => <button disabled={displayOnly} className={value?.section === section.id && value?.group === group.id ? 'active' : ''} onClick={() => !displayOnly && onOpen?.({ section: section.id, group: group.id })} key={group.id}>{group.name}<CaretRight size={12} /></button>)}</div>
      </div>)}</div>}
      {displayOnly && expanded && <p className="library-planning-note">本期保留分类展示，暂不开放选择与素材联动</p>}
    </div>
  );
}

function MaterialDetailDrawer({ selection, onClose, onSelect, selectedItem }) {
  if (!selection) return null;
  const section = materialLibrary.find((item) => item.id === selection.section);
  const group = section?.groups.find((item) => item.id === selection.group);
  if (!section || !group) return null;
  const thumbnails = section.id === 'person'
    ? [furnitureAssets.presenter, furnitureAssets.presenter, furnitureAssets.chair, furnitureAssets.presenter]
    : section.id === 'product'
      ? [furnitureAssets.cabinet, furnitureAssets.chair, furnitureAssets.cabinet, furnitureAssets.chair]
      : [furnitureAssets.chair, furnitureAssets.cabinet, furnitureAssets.room, furnitureAssets.chair];

  return (
    <aside className="material-detail-drawer">
      <header><div><span>ASSET LIBRARY</span><h3>{section.name} · {group.name}</h3><p>选择后将作为 02 目标素材应用</p></div><button onClick={onClose} aria-label="关闭素材详情"><X size={17} /></button></header>
      <div className="asset-horizontal-list">
        <button className="asset-upload-card"><UploadSimple size={21} /><b>上传素材</b><small>JPG / PNG / MP4</small></button>
        {group.items.map((item, index) => <button className={`asset-preview-card ${selectedItem === item ? 'active' : ''}`} onClick={() => onSelect(item)} key={item}><img src={thumbnails[index]} alt={`${item}素材预览`} /><span>{item}</span>{selectedItem === item && <i><Check size={11} weight="bold" /></i>}</button>)}
      </div>
      <footer><span>上传入口固定在最左侧，可左右滑动浏览更多素材</span><div><button onClick={onClose}>取消</button><button className="dark" onClick={onClose}>应用素材</button></div></footer>
    </aside>
  );
}

function StyleSelector({ selected, onSelect }) {
  return (
    <div className="style-selector">
      <div className="style-tabs"><button className="active">室内家装</button><button>室内公装</button><button>自定义参考图</button></div>
      <div className="style-grid">{stylePresets.map((style) => <button className={selected === style.name ? 'active' : ''} onClick={() => onSelect(style.name)} key={style.name}><img src={style.image} alt={`${style.name}风格预览`} /><span>{style.name}</span>{selected === style.name && <i><Check size={11} weight="bold" /></i>}</button>)}</div>
    </div>
  );
}

function VideoAdvancedSettings({ enhanced = false }) {
  const [referenceMode, setReferenceMode] = useState('全能参考');
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [watermarkEnabled, setWatermarkEnabled] = useState(false);
  const [model, setModel] = useState('视频生成增强版');
  const [duration, setDuration] = useState('10 秒');
  const fastMode = model === '视频生成快速版';
  return (
    <div className="video-advanced-settings">
      {enhanced && <label className="model-field"><span>生成模型</span><select value={model} onChange={(event) => { setModel(event.target.value); if (event.target.value === '视频生成快速版') setAudioEnabled(false); }}><option>视频生成增强版</option><option>视频生成快速版</option></select><small>{fastMode ? '适合快速预览，可用规格将自动收敛' : '适合高质量主体替换与连续帧稳定性'}</small></label>}
      <div className="reference-mode"><span>参考方式</span><div>{['全能参考', '首尾帧'].map((item) => <button className={referenceMode === item ? 'active' : ''} onClick={() => setReferenceMode(item)} key={item}>{item === '全能参考' ? <Sparkle size={14} /> : <Layout size={14} />}{item}</button>)}</div></div>
      <div className="inline-fields three"><label><span>视频比例</span><select><option>自适应</option><option>16 : 9</option><option>9 : 16</option><option>1 : 1</option>{!fastMode && <><option>4 : 3</option><option>3 : 4</option><option>21 : 9</option></>}</select></label><label><span>画质</span><select defaultValue="1080P"><option>480P</option><option>720P</option><option>1080P</option>{!fastMode && <option>4K</option>}</select></label><label><span>视频时长</span><select value={duration} onChange={(event) => setDuration(event.target.value)}><option>5 秒</option><option>10 秒</option>{!fastMode && <option>15 秒</option>}<option>自定义</option></select></label></div>
      {duration === '自定义' && <label className="custom-duration"><span>自定义时长</span><input type="number" min="4" max="30" defaultValue="8" /><b>秒（最短 4 秒）</b></label>}
      <ToggleRow label="生成音频" description={fastMode ? '当前模型暂不支持音频生成' : '同时生成环境音或口播音轨'} checked={!fastMode && audioEnabled} onChange={(value) => !fastMode && setAudioEnabled(value)} />
      {enhanced && <ToggleRow label="添加平台水印" description="默认关闭，可在生成前主动开启" checked={watermarkEnabled} onChange={setWatermarkEnabled} />}
    </div>
  );
}

function VoiceLibrary({ notify }) {
  const [voiceMode, setVoiceMode] = useState('文本朗读');
  const [voice, setVoice] = useState('温柔姐姐');
  const [uploadedVoice, setUploadedVoice] = useState(false);
  return (
    <div className="voice-library-block">
      <div className="voice-mode-tabs"><button className={voiceMode === '文本朗读' ? 'active' : ''} onClick={() => setVoiceMode('文本朗读')}>文本朗读</button><button className={voiceMode === '上传本地配音' ? 'active' : ''} onClick={() => setVoiceMode('上传本地配音')}>上传本地配音</button></div>
      {voiceMode === '文本朗读' ? <>
        <textarea defaultValue="这款实木餐边柜采用北美 FAS 级橡木，温润木纹让空间更有呼吸感。" />
        <button className="listen-button" onClick={() => notify('正在试听当前文案')}><Play size={13} weight="fill" />试听文案</button>
        <div className="voice-filter"><button className="active">全部</button><button>职业</button><button>少年</button><button>女声</button></div>
        <div className="voice-card-grid">{voicePresets.map((item) => <button className={voice === item.name ? 'active' : ''} onClick={() => setVoice(item.name)} key={item.name}><img src={item.image} alt={`${item.name}音色头像`} /><span><b>{item.name}</b><small>{item.meta}</small></span><Play size={12} weight="fill" /></button>)}</div>
      </> : <button className={`upload-audio compact ${uploadedVoice ? 'uploaded' : ''}`} onClick={() => setUploadedVoice(true)}><UploadSimple size={20} /><b>{uploadedVoice ? 'my-brand-voice.wav' : '上传自定义音色'}</b><small>WAV / MP3，建议 15 秒以上</small></button>}
    </div>
  );
}

function WorkspaceHeader({ tool, onBack, onTasks }) {
  const Icon = tool.icon;
  return (
    <header className="workspace-header">
      <div className="workspace-title"><button className="icon-button" onClick={onBack} aria-label="返回首页"><ArrowLeft size={19} /></button><span><Icon size={19} weight="duotone" /></span><div><p>创作工具 / {imageTools.some((item) => item.id === tool.id) ? '图像创作' : '视频创作'}</p><h1>{tool.name}</h1></div></div>
      <button className="workspace-task-link" onClick={onTasks}><ClockCounterClockwise size={17} />任务记录</button>
    </header>
  );
}

function HistoryRail({ tool, generated }) {
  const sources = generated ? [tool.image, furnitureAssets.chair, furnitureAssets.cabinet] : [furnitureAssets.chair, furnitureAssets.cabinet, furnitureAssets.room];
  return (
    <aside className="history-rail">
      <div className="rail-head"><div><span>RESULT</span><h3>生成结果</h3></div><button aria-label="更多结果"><SquaresFour size={18} /></button></div>
      <div className="history-list">
        {sources.map((image, index) => <button className={generated && index === 0 ? 'current' : ''} key={`${image}-${index}`}><img src={image} alt={`${tool.name}历史结果 ${index + 1}`} /><span>{index === 0 && generated ? '刚刚' : `${index + 1} 天前`}</span></button>)}
      </div>
      <button className="rail-download" onClick={() => {}}><DownloadSimple size={17} />下载当前结果</button>
    </aside>
  );
}

function ImageWorkbench({ tool, onBack, onTasks, notify }) {
  const [uploaded, setUploaded] = useState(false);
  const [targetUploaded, setTargetUploaded] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('家具精修 V1');
  const [status, setStatus] = useState('idle');
  const [batchEnabled, setBatchEnabled] = useState(true);
  const [selectionMode, setSelectionMode] = useState('智能选区');
  const [style, setStyle] = useState('现代简约');
  const [librarySelection, setLibrarySelection] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState('');

  const generate = () => {
    setStatus('generating');
    window.setTimeout(() => { setStatus('done'); notify(`${tool.name}预览已生成`); }, 1200);
  };

  return (
    <main className="workspace-main">
      <WorkspaceHeader tool={tool} onBack={onBack} onTasks={onTasks} />
      <div className="workbench image-workbench">
        <aside className="control-panel">
          <div className="panel-section"><StepLabel number="01" title="添加原图" description="可添加多张待处理图片" /><UploadPanel uploaded={uploaded} setUploaded={setUploaded} label="添加原始图片" uploadedLabel="已添加 3 张原图" uploadedFiles="living-room-01.jpg · 共 3 张" /></div>
          <div className="panel-section"><StepLabel number="02" title="素材图片" description="添加目标图或参考素材" /><UploadPanel uploaded={targetUploaded} setUploaded={setTargetUploaded} label={tool.id === 'scene' ? '添加风格参考图' : tool.id === 'smart-replace' ? '添加替换目标素材' : tool.id === 'aplus' ? '添加版式参考图' : '添加目标参考图'} uploadedLabel="目标素材已添加" uploadedFiles={tool.id === 'scene' ? 'modern-style-reference.jpg' : 'target-furniture.png'} /><ToggleRow label="批量生成" description="按 01 中的多张原图循环生成" checked={batchEnabled} onChange={setBatchEnabled} /></div>

          {tool.id === 'inpaint' && <div className="panel-section"><StepLabel number="03" title="选择区域" description="选择需要重新生成的画面范围" /><SelectionModePicker value={selectionMode} onChange={setSelectionMode} /></div>}

          {tool.id === 'smart-replace' && <div className="panel-section"><StepLabel number="03" title="替换素材库" description="按材质、人物或产品查找目标素材" /><MaterialLibraryMenu value={librarySelection} onOpen={setLibrarySelection} />{selectedMaterial && <div className="selected-asset-chip"><Check size={12} weight="bold" /><span>已选：{selectedMaterial}</span><button onClick={() => setSelectedMaterial('')}><X size={11} /></button></div>}</div>}

          {tool.id === 'scene' && <div className="panel-section"><StepLabel number="03" title="风格化" description="选择需要迁移的空间风格" /><StyleSelector selected={style} onSelect={setStyle} /></div>}

          <div className="panel-section flex-fill"><StepLabel number={['inpaint', 'smart-replace', 'scene'].includes(tool.id) ? '04' : '03'} title="生成设置" description="描述想要的家具效果" />
            <label className="field-label">提示词</label>
            <textarea className="prompt-input" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder={tool.id === 'white-bg' ? '例如：保留完整家具轮廓，生成纯白背景与自然接地阴影' : tool.id === 'scene' ? `例如：保留家具结构，将空间迁移为${style}风格，光线自然` : tool.id === 'inpaint' ? `例如：使用${selectionMode}修改选中区域，保留周围结构与光影` : '例如：保留实木椅结构与木纹，将坐垫替换为米白色羊羔绒'} />
            <label className="field-label">生成模型</label>
            <select value={model} onChange={(event) => setModel(event.target.value)}><option>家具精修 V1</option><option>场景生成 V1</option><option>商品图增强 V1</option></select>
            <div className="inline-fields"><label><span>画面比例</span><select><option>4 : 3</option><option>1 : 1</option><option>16 : 9</option></select></label><label><span>单图生成数量</span><select><option>2 张</option><option>4 张</option></select></label></div>
            {batchEnabled && <div className="batch-summary"><SquaresFour size={15} /><span>3 张原图 × 2 个结果</span><b>本任务预计生成 6 张</b></div>}
          </div>
          <button className="generate-button" disabled={!uploaded || status === 'generating'} onClick={generate}>{status === 'generating' ? <><SpinnerGap className="spin" size={18} />正在生成</> : <><Sparkle size={18} weight="fill" />生成图片</>}</button>
        </aside>

        <MaterialDetailDrawer selection={librarySelection} selectedItem={selectedMaterial} onSelect={(item) => { setSelectedMaterial(item); setTargetUploaded(true); }} onClose={() => setLibrarySelection(null)} />

        <section className="preview-stage">
          <div className="stage-toolbar"><span>{status === 'done' ? '生成预览' : '预览等待区'}</span><div><button>适应画布</button><button>100%</button></div></div>
          <div className={`preview-canvas ${status}`}>
            {!uploaded && <div className="empty-preview"><span><ImageSquare size={32} weight="duotone" /></span><h2>添加家具素材，开始创作</h2><p>上传后将在这里预览原图与生成结果</p></div>}
            {uploaded && status === 'idle' && <div className="source-preview"><img src={tool.image} alt="已上传家具素材预览" /><span>原始素材 · 1 / 3</span>{tool.id === 'inpaint' && <div className="canvas-selection-toolbar"><b>{selectionMode}</b><small>在画布中选择需要重绘的区域</small></div>}</div>}
            {status === 'generating' && <div className="generation-state"><SpinnerGap className="spin" size={36} /><h2>正在生成家具效果</h2><p>正在处理结构、材质与环境光影…</p><div className="generation-progress"><i /></div></div>}
            {status === 'done' && <div className="result-preview"><img src={tool.id === 'white-bg' ? furnitureAssets.cabinet : tool.id === 'scene' ? furnitureAssets.room : furnitureAssets.chair} alt={`${tool.name}生成结果`} /><span><Check size={14} weight="bold" />{batchEnabled ? '批量生成完成 · 6 张' : '生成完成'}</span></div>}
          </div>
          <div className="stage-footer"><span>内容由 AI 生成，请在发布前完成审核</span><div><button onClick={() => setStatus('idle')}>重新生成</button><button className="dark" onClick={() => notify('结果已保存到资源中心')}>保存到资源中心</button></div></div>
        </section>
        <HistoryRail tool={tool} generated={status === 'done'} />
      </div>
    </main>
  );
}

function VideoHistoryRail({ tool, collapsed, onToggle, enhanced = false, notify }) {
  const [previewRecord, setPreviewRecord] = useState(null);
  const [removed, setRemoved] = useState([]);
  const records = [
    { id: '20260828115642', title: `${tool.name} · 客厅短片`, time: '今天 11:56', status: '已完成', image: tool.id === 'lip-sync' ? furnitureAssets.presenter : tool.image },
    { id: '20260827152307', title: '产品片角标处理', time: '昨天 15:23', status: '失败', image: furnitureAssets.chair },
    { id: '20260826103533', title: '北美站客厅场景', time: '8月26日', status: '已完成', image: furnitureAssets.room },
  ].filter((record) => !removed.includes(record.id));

  return (
    <aside className={`video-history-rail ${collapsed ? 'collapsed' : ''}`}>
      <header>
        {!collapsed && <div><span>HISTORY</span><h3>历史记录</h3></div>}
        <button className="history-toggle" onClick={onToggle} aria-label={collapsed ? '展开历史记录' : '收起历史记录'} aria-expanded={!collapsed}>
          {collapsed ? <CaretLeft size={17} /> : <CaretRight size={17} />}
        </button>
      </header>
      {collapsed ? <div className="collapsed-history-label"><ClockCounterClockwise size={20} /><span>历史记录</span></div> : <div className={`video-history-list ${enhanced ? 'enhanced' : ''}`}>
        {records.map((record, index) => enhanced ? <article className={index === 0 ? 'active' : ''} key={record.id}>
          <button className="history-card-main" onClick={() => setPreviewRecord(record)}><img src={record.image} alt={`${record.title}缩略图`} /><span><b>{record.title}</b><small>{record.id}</small><em className={`mini-status ${record.status === '失败' ? 'failed' : ''}`}>{record.status} · {record.time}</em></span></button>
          <div><button onClick={() => setPreviewRecord(record)}>查看详情</button><button onClick={() => notify?.('已回填该任务的素材、要求与参数')}>再次生成</button><button onClick={() => setRemoved((items) => [...items, record.id])}>删除</button></div>
        </article> : <button className={index === 0 ? 'active' : ''} key={`${record.title}-${record.time}`}><img src={record.image} alt={`${record.title}缩略图`} /><span><b>{record.title}</b><small>{record.time}</small></span></button>)}
        {enhanced && !records.length && <div className="history-empty"><ClockCounterClockwise size={20} /><span>暂无历史任务</span></div>}
      </div>}
      {previewRecord && <div className="history-preview-overlay" onMouseDown={() => setPreviewRecord(null)}><section onMouseDown={(event) => event.stopPropagation()}><header><div><span>任务快速预览</span><h3>{previewRecord.title}</h3><p>{previewRecord.id} · {previewRecord.time}</p></div><button onClick={() => setPreviewRecord(null)}><X size={17} /></button></header><div className="history-preview-grid"><figure><img src={previewRecord.image} alt="输入素材预览" /><figcaption>输入素材</figcaption></figure><figure><img src={previewRecord.status === '失败' ? furnitureAssets.chair : tool.image} alt="生成结果预览" /><figcaption>{previewRecord.status === '失败' ? '生成失败' : '生成结果'}</figcaption></figure></div><div className="history-parameter-line"><span>1080P</span><span>16:9</span><span>10 秒</span><span>保留音轨</span></div><footer><button onClick={() => notify?.('结果已开始下载')}><DownloadSimple size={14} />下载结果</button><button className="dark" onClick={() => { setPreviewRecord(null); notify?.('已回填该任务的素材、要求与参数'); }}><Repeat size={14} />再次生成</button></footer></section></div>}
    </aside>
  );
}

function StandardVideoWorkbench({ tool, onBack, onTasks, onTool, notify, initialTask }) {
  const [uploaded, setUploaded] = useState(Boolean(initialTask));
  const [targetUploaded, setTargetUploaded] = useState(Boolean(initialTask && tool.id === 'video-replace'));
  const [status, setStatus] = useState('idle');
  const [eraseMode, setEraseMode] = useState('智能选区');
  const [brushSize, setBrushSize] = useState(40);
  const [continuousRecognition, setContinuousRecognition] = useState(true);
  const [hasSelection, setHasSelection] = useState(Boolean(initialTask && tool.id === 'subtitle'));
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const [historyCollapsed, setHistoryCollapsed] = useState(false);
  const [librarySelection, setLibrarySelection] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [creativeBrief, setCreativeBrief] = useState(initialTask?.brief || '');
  const [storyboardPrompt, setStoryboardPrompt] = useState('');
  const [storyboardOriginal, setStoryboardOriginal] = useState('');
  const [promptExpanded, setPromptExpanded] = useState(false);

  const generateStoryboard = () => {
    const generated = '镜头1（0–2秒）：中景推进，展示实木餐边柜完整轮廓与客厅关系；镜头2（2–4秒）：微距横移，强调北美橡木纹理和圆润倒角；镜头3（4–5秒）：抽屉开合与储物演示，最后定格品牌卖点。整体采用自然晨光与低饱和暖色调。';
    setStoryboardPrompt(generated);
    setStoryboardOriginal(generated);
    notify('AI 分镜提示词已生成，可继续修改');
  };

  const generate = () => {
    setActivePreviewIndex(0);
    setStatus('generating');
    window.setTimeout(() => { setStatus('done'); setActivePreviewIndex(1); notify(`${tool.name}预览已生成，可左右切换同一任务的多个结果`); }, 1300);
  };

  const isPrdTool = ['video-replace', 'subtitle'].includes(tool.id);
  const canGenerate = tool.id === 'video-replace' ? uploaded && targetUploaded : tool.id === 'subtitle' ? uploaded && hasSelection : uploaded;
  const missingHint = tool.id === 'video-replace'
    ? !uploaded ? '请先上传 01 需要更改的视频' : !targetUploaded ? '请继续上传 02 目标图片或参考视频' : '素材已齐全，可以提交生成'
    : tool.id === 'subtitle'
      ? !uploaded ? '请先上传待处理视频' : !hasSelection ? '请在预览画面中确认需要消除的区域' : '视频与选区已确认，可以提交生成'
      : '';
  const resultImages = tool.id === 'subtitle'
    ? [furnitureAssets.presenter, furnitureAssets.room, furnitureAssets.chair]
    : [furnitureAssets.cabinet, furnitureAssets.chair, furnitureAssets.room];
  const previewItems = [
    { type: 'source', label: '原始素材', meta: '视频 1 · 00:15', image: tool.image },
    ...(status === 'done' ? resultImages.map((image, index) => ({ type: 'result', label: `结果 ${index + 1}`, meta: '同一任务 · 00:15', image })) : []),
  ];
  const safePreviewIndex = Math.min(activePreviewIndex, previewItems.length - 1);
  const activePreview = previewItems[safePreviewIndex];
  const changePreview = (nextIndex) => setActivePreviewIndex(Math.max(0, Math.min(nextIndex, previewItems.length - 1)));

  return (
    <main className="workspace-main">
      <WorkspaceHeader tool={tool} onBack={onBack} onTasks={onTasks} />
      <div className={`workbench video-workbench ${historyCollapsed ? 'history-collapsed' : ''}`}>
        <aside className="control-panel video-controls">
          <div className="panel-section"><StepLabel number="01" title={tool.id === 'subtitle' ? '上传原视频' : tool.id === 'presenter' ? '上传口播视频' : '需要更改的内容'} description="支持添加多个素材并拖拽调整顺序" />{isPrdTool ? <ManagedUploadPanel uploaded={uploaded} setUploaded={(value) => { setUploaded(value); if (!value) { setStatus('idle'); setHasSelection(false); setActivePreviewIndex(0); } }} kind="video" label={tool.id === 'subtitle' ? '添加待处理视频' : '添加需要更改的视频'} sequenceLabel="视频 1" fileName="solid-wood-living-room.mp4" /> : <UploadPanel uploaded={uploaded} setUploaded={setUploaded} multiple={false} label={tool.id === 'presenter' ? '添加人物口播视频' : '添加需要更改的视频'} formats="MP4 / MOV" uploadedLabel="视频已添加" uploadedFiles="solid-wood-living-room.mp4 · 00:15" />}</div>

          {['video-replace', 'storyboard'].includes(tool.id) && <div className="panel-section"><StepLabel number="02" title="目标素材" description="上传目标图片或参考视频" />{tool.id === 'video-replace' ? <ManagedUploadPanel uploaded={targetUploaded} setUploaded={setTargetUploaded} kind="image" label="添加目标图片 / 参考视频" sequenceLabel="目标素材 1" fileName="target-oak-cabinet.png" /> : <UploadPanel uploaded={targetUploaded} setUploaded={setTargetUploaded} multiple={false} label="添加目标图片 / 视频" formats="JPG / PNG / MP4 / MOV" uploadedLabel="目标素材已添加" uploadedFiles="target-oak-cabinet.png" />}<MaterialLibraryMenu value={librarySelection} onOpen={setLibrarySelection} displayOnly={tool.id === 'video-replace'} />{selectedMaterial && <div className="selected-asset-chip"><Check size={12} weight="bold" /><span>已选：{selectedMaterial}</span><button onClick={() => setSelectedMaterial('')}><X size={11} /></button></div>}</div>}

          {tool.id === 'subtitle' && <div className="panel-section flex-fill"><StepLabel number="02" title="选择消除区域" description="识别、涂抹或修正字幕与水印范围" /><div className="erase-tabs">{['智能选区', '涂抹选区', '擦除选区'].map((item) => <button className={eraseMode === item ? 'active' : ''} onClick={() => setEraseMode(item)} key={item}>{item === '擦除选区' ? <Eraser size={16} /> : item === '涂抹选区' ? <PaintBrush size={16} /> : <MagicWand size={16} />}{item}<small>{item === '智能选区' ? '自动定位字幕或标记' : item === '涂抹选区' ? '在画面上标记范围' : '修正已选择的部分'}</small></button>)}</div>{eraseMode === '智能选区' ? <button className={`detect-area-button ${hasSelection ? 'done' : ''}`} disabled={!uploaded} onClick={() => setHasSelection(true)}>{hasSelection ? <><CheckCircle size={15} weight="fill" />已识别 1 个连续区域</> : <><MagicWand size={15} />识别字幕 / 水印区域</>}</button> : <p className="canvas-tool-hint">请在中间预览画面中拖动{eraseMode === '擦除选区' ? '擦除' : '标记'}；本原型点击画面即可预览状态。</p>}<label className="range-field"><span>画笔大小 <b>{brushSize}</b></span><input type="range" min="10" max="80" value={brushSize} onChange={(event) => setBrushSize(event.target.value)} /></label><label className="check-row"><input type="checkbox" checked={continuousRecognition} onChange={(event) => setContinuousRecognition(event.target.checked)} />连续识别相同位置的字幕区域</label></div>}

          {tool.id === 'presenter' && <>
            <div className="panel-section"><StepLabel number="02" title="创作需求" description="输入需要替换为新音色的口播文案" /><label className="field-label">口播文案</label><textarea className="prompt-input compact" value={creativeBrief} onChange={(event) => setCreativeBrief(event.target.value)} placeholder="输入一段家具产品口播文案，可先试听再选择音色" /></div>
            <div className="panel-section flex-fill"><StepLabel number="03" title="声音素材库" description="试听预置音色或上传自定义音色" /><VoiceLibrary notify={notify} /></div>
          </>}

          {['video-replace', 'storyboard'].includes(tool.id) && <div className="panel-section flex-fill"><StepLabel number="03" title={tool.id === 'storyboard' ? 'AI 分镜设置' : '视频设置'} description="描述生成目标并设置输出参数" /><label className="field-label">创作需求</label><textarea className="prompt-input compact" value={creativeBrief} onChange={(event) => setCreativeBrief(event.target.value)} placeholder={tool.id === 'storyboard' ? '输入家具卖点、目标渠道、视频节奏与受众，例如：亚马逊主图视频，突出橡木材质与储物能力' : '例如：将视频中的沙发替换为目标实木沙发，保持镜头运动、人物动作和环境光'} />
            {tool.id === 'storyboard' && <div className="storyboard-generator"><button className="ai-storyboard-button" onClick={generateStoryboard}><Sparkle size={15} weight="fill" />AI 分镜生成</button>{storyboardPrompt && <div className="storyboard-prompt-box"><div><b>分镜提示词</b><span>已由 AI 生成，可二次修改</span></div><textarea value={storyboardPrompt} onChange={(event) => setStoryboardPrompt(event.target.value)} /><footer><button onClick={() => setStoryboardPrompt(storyboardOriginal)}><Repeat size={13} />一键还原</button><button onClick={() => setPromptExpanded(true)}><Layout size={13} />放大查看</button><button className="save" onClick={() => notify('分镜提示词修改已保存')}><Check size={13} />保存修改</button></footer></div>}</div>}
            <label className="field-label">输出规格与生成设置</label><VideoAdvancedSettings enhanced={tool.id === 'video-replace'} />
          </div>}
          {isPrdTool && <div className={`requirement-hint ${canGenerate ? 'ready' : ''}`}>{canGenerate ? <CheckCircle size={14} weight="fill" /> : <Info size={14} />}{missingHint}</div>}
          <button className="generate-button" disabled={!canGenerate || status === 'generating'} onClick={generate}>{status === 'generating' ? <><SpinnerGap className="spin" size={18} />正在处理</> : <><Sparkle size={18} weight="fill" />{isPrdTool ? '04 提交生成' : '生成视频'}</>}</button>
        </aside>
        {tool.id !== 'video-replace' && <MaterialDetailDrawer selection={librarySelection} selectedItem={selectedMaterial} onSelect={(item) => { setSelectedMaterial(item); setTargetUploaded(true); }} onClose={() => setLibrarySelection(null)} />}
        <section className="preview-stage video-stage">
          <div className="stage-toolbar"><span>{status === 'done' ? '当前任务结果' : '主预览'}</span>{isPrdTool && uploaded && status !== 'generating' && <em>当前任务 · {safePreviewIndex + 1}/{previewItems.length}</em>}</div>
          <div className={`video-canvas ${status}`}>
            {!uploaded && <div className="empty-preview"><span><VideoCamera size={32} weight="duotone" /></span><h2>添加需要更改的视频，开始创作</h2><p>上传后将在这里预览原视频、目标素材与生成结果</p></div>}
            {uploaded && status !== 'generating' && <div className={`video-frame ${tool.id === 'subtitle' && eraseMode !== '智能选区' ? 'canvas-selectable' : ''}`} onClick={() => { if (tool.id === 'subtitle' && eraseMode === '涂抹选区') setHasSelection(true); if (tool.id === 'subtitle' && eraseMode === '擦除选区') setHasSelection(false); }}><img src={activePreview.image} alt={activePreview.type === 'result' ? `${activePreview.label}预览画面` : '原始视频预览画面'} /><button aria-label="播放" onClick={(event) => event.stopPropagation()}><Play size={25} weight="fill" /></button><span>{activePreview.label} · {activePreview.meta}</span>{tool.id === 'subtitle' && hasSelection && activePreview.type === 'source' && <div className="selection-box"><i /><i /><i /><i /><b>{continuousRecognition ? '连续识别' : '单帧选区'}</b></div>}</div>}
            {isPrdTool && uploaded && status !== 'generating' && previewItems.length > 1 && <><button className="preview-switch-arrow left" disabled={safePreviewIndex === 0} onClick={() => changePreview(safePreviewIndex - 1)} aria-label="查看当前任务的上一个内容"><CaretLeft size={21} weight="bold" /></button><button className="preview-switch-arrow right" disabled={safePreviewIndex === previewItems.length - 1} onClick={() => changePreview(safePreviewIndex + 1)} aria-label="查看当前任务的下一个内容"><CaretRight size={21} weight="bold" /></button></>}
            {isPrdTool && uploaded && status !== 'generating' && <div className="preview-result-dock"><button className="dock-arrow" disabled={safePreviewIndex === 0} onClick={() => changePreview(safePreviewIndex - 1)} aria-label="上一个"><CaretLeft size={15} /></button><div className="preview-result-items">{previewItems.map((item, index) => <button className={`preview-result-item ${safePreviewIndex === index ? 'active' : ''}`} onClick={() => changePreview(index)} aria-label={`查看${item.label}`} key={`${item.label}-${index}`}><span><img src={item.image} alt={`${item.label}缩略图`} />{item.type === 'source' ? <Play size={9} weight="fill" /> : <Check size={9} weight="bold" />}</span><b>{item.label}</b><small>{item.type === 'source' ? '原视频' : '同任务结果'}</small></button>)}</div><button className="dock-arrow" disabled={safePreviewIndex === previewItems.length - 1} onClick={() => changePreview(safePreviewIndex + 1)} aria-label="下一个"><CaretRight size={15} /></button></div>}
            {status === 'generating' && <div className="generation-state"><SpinnerGap className="spin" size={36} /><h2>正在处理视频</h2><p>正在分析镜头、家具主体与时间范围…</p><div className="generation-progress"><i /></div></div>}
          </div>
          <div className="stage-footer"><span>生成任务可在后台运行，完整记录进入任务管理</span><div><button onClick={() => { setStatus('idle'); setActivePreviewIndex(0); }}>重新设置</button><button className="dark" disabled={status !== 'done'} onClick={() => notify('视频已保存到资源中心')}>保存结果</button></div></div>
        </section>
        <VideoHistoryRail tool={tool} collapsed={historyCollapsed} onToggle={() => setHistoryCollapsed(!historyCollapsed)} enhanced={isPrdTool} notify={notify} />
        {promptExpanded && <div className="prompt-expand-overlay" onMouseDown={() => setPromptExpanded(false)}><section onMouseDown={(event) => event.stopPropagation()}><header><div><span>AI STORYBOARD</span><h3>完整分镜提示词</h3></div><button onClick={() => setPromptExpanded(false)}><X size={18} /></button></header><textarea value={storyboardPrompt} onChange={(event) => setStoryboardPrompt(event.target.value)} /><footer><button onClick={() => setStoryboardPrompt(storyboardOriginal)}><Repeat size={14} />一键还原</button><button className="dark" onClick={() => { setPromptExpanded(false); notify('完整分镜提示词已保存'); }}><Check size={14} />保存并返回</button></footer></section></div>}
      </div>
    </main>
  );
}

function LipSyncWorkbench({ tool, onBack, onTasks, onTool, notify }) {
  const [videoReady, setVideoReady] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [scriptMode, setScriptMode] = useState('文案朗读');
  const [script, setScript] = useState('这款餐边柜选用北美 FAS 级橡木，温润木纹让客厅更有呼吸感。');
  const [historyCollapsed, setHistoryCollapsed] = useState(false);

  const addVideo = () => {
    setAnalyzing(true);
    window.setTimeout(() => { setAnalyzing(false); setVideoReady(true); notify('视频人物与音轨识别完成'); }, 1000);
  };

  return (
    <main className="workspace-main">
      <WorkspaceHeader tool={tool} onBack={onBack} onTasks={onTasks} />
      {!videoReady ? <div className="lip-upload-page">
        <div className="lip-intro"><span className="eyebrow"><Waveform size={14} weight="fill" /> 家具口播</span><h2>让新文案，自然说出口。</h2><p>先上传一段清晰的人物家具口播视频，系统将识别人脸与原始音轨。</p></div>
        <div className="lip-upload-grid">
          <button className="large-upload" onClick={addVideo}><span><VideoCamera size={28} weight="duotone" /><Plus size={14} weight="bold" /></span><strong>上传视频</strong><small>MP4 / MOV，建议正脸、无遮挡</small></button>
          <button className={`large-upload ${audioReady ? 'uploaded' : ''}`} onClick={() => setAudioReady(true)}><span>{audioReady ? <Check size={28} weight="bold" /> : <Microphone size={28} weight="duotone" />}</span><strong>{audioReady ? '已添加本地配音' : '添加音频（可选）'}</strong><small>也可进入下一步后使用文案和默认音色</small></button>
        </div>
        {analyzing && <div className="analysis-overlay"><SpinnerGap className="spin" size={38} /><h3>正在识别人脸与音轨</h3><div className="generation-progress"><i /></div></div>}
      </div> : <div className={`lip-editor ${historyCollapsed ? 'history-collapsed' : ''}`}>
        <section className="lip-preview">
          <div className="stage-toolbar"><span>口型预览</span><div><button>原视频</button><button>对口型预览</button></div></div>
          <div className="portrait-stage"><img src={furnitureAssets.presenter} alt="人物讲解实木家具的口播视频预览" /><button aria-label="播放"><Play size={26} weight="fill" /></button><span>人物 1 · 已识别</span></div>
          <div className="timeline detailed"><span>00:00</span><div><i /><b /><em>人物 1</em><em className="audio-track">默认音色 · 温柔女声</em></div><span>00:15</span></div>
        </section>
        <aside className="voice-panel">
          <div className="voice-person"><span><UserCircle size={22} weight="duotone" /></span><div><b>人物 1</b><small>正脸清晰 · 可生成</small></div></div>
          <div className="voice-tabs"><button className={scriptMode === '文案朗读' ? 'active' : ''} onClick={() => setScriptMode('文案朗读')}>文案朗读</button><button className={scriptMode === '上传本地配音' ? 'active' : ''} onClick={() => setScriptMode('上传本地配音')}>上传本地配音</button></div>
          {scriptMode === '文案朗读' ? <><textarea value={script} onChange={(event) => setScript(event.target.value)} /><button className="listen-button"><Play size={14} weight="fill" />试听文案</button><label className="field-label">默认音色</label><div className="voice-options"><button className="active"><span>温柔女声</span><Play size={13} /></button><button><span>品牌女声</span><Play size={13} /></button><button><span>自然男声</span><Play size={13} /></button></div></> : <button className={`upload-audio ${audioReady ? 'uploaded' : ''}`} onClick={() => setAudioReady(true)}><UploadSimple size={22} /><b>{audioReady ? 'local-voice.wav' : '上传 WAV / MP3 音频'}</b></button>}
          <div className="voice-settings"><label><span>语速</span><input type="range" min="80" max="120" defaultValue="100" /><b>1.0x</b></label><label><span>情感</span><select><option>自然</option><option>高兴</option><option>亲切</option></select></label></div>
          <button className="generate-button" onClick={() => notify('对口型任务已提交，可在任务管理中查看')}><Sparkle size={18} weight="fill" />生成对口型视频</button>
        </aside>
        <VideoHistoryRail tool={tool} collapsed={historyCollapsed} onToggle={() => setHistoryCollapsed(!historyCollapsed)} />
      </div>}
    </main>
  );
}

function TaskStatus({ status, onError }) {
  return <span className={`task-status status-${status}`}>{status === '生成中' && <SpinnerGap className="spin" size={13} />}{status === '已完成' && <CheckCircle size={13} weight="fill" />}{status === '失败' && <button aria-label="查看失败原因" onClick={(event) => { event.stopPropagation(); onError?.(); }}><WarningCircle size={14} weight="fill" /></button>}{status}</span>;
}

function TaskCenter({ notify, onRegenerate }) {
  const [statusFilter, setStatusFilter] = useState('全部');
  const [toolFilter, setToolFilter] = useState('全部功能');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('提交时间');
  const [pageSize, setPageSize] = useState('10');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeTask, setActiveTask] = useState(null);
  const [errorTask, setErrorTask] = useState(null);
  const [previewTask, setPreviewTask] = useState(null);
  const [deleteTask, setDeleteTask] = useState(null);
  const [briefExpanded, setBriefExpanded] = useState(false);

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    const statusMatch = statusFilter === '全部' || task.status === statusFilter;
    const toolMatch = toolFilter === '全部功能' || task.tool === toolFilter;
    const keyword = query.trim().toLowerCase();
    return statusMatch && toolMatch && (!keyword || `${task.title}${task.id}${task.tool}`.toLowerCase().includes(keyword));
  }), [statusFilter, toolFilter, query, sortBy]);

  const counts = { 全部: tasks.length, 生成中: tasks.filter((item) => item.status === '生成中').length, 已完成: tasks.filter((item) => item.status === '已完成').length, 失败: tasks.filter((item) => item.status === '失败').length };
  const toggleTask = (id) => setSelectedIds((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]);
  const downloadableSelected = selectedIds.filter((id) => tasks.find((task) => task.id === id)?.status === '已完成');

  if (activeTask) return (
    <main className="task-center-main">
      <header className="task-center-header"><div><button className="task-back" onClick={() => { setActiveTask(null); setBriefExpanded(false); }}><ArrowLeft size={17} />返回任务列表</button><p>TASK DETAIL</p><h1>{activeTask.tool}</h1></div><div className="task-detail-actions"><button onClick={() => onRegenerate(activeTask)}><Repeat size={16} />再次生成</button><button disabled={activeTask.status !== '已完成'} onClick={() => notify('正在下载该任务的全部生成结果')}><DownloadSimple size={16} />下载</button><button className="danger" disabled={activeTask.status === '生成中'} onClick={() => setDeleteTask(activeTask)}><Trash size={16} />删除</button></div></header>
      <div className="task-detail-body">
        <section className="task-summary-card"><div><span>任务 ID</span><b>{activeTask.id}</b><button onClick={() => { navigator.clipboard?.writeText(activeTask.id); notify('任务 ID 已复制'); }}><Copy size={14} />复制</button></div><div><span>任务状态</span><TaskStatus status={activeTask.status} onError={() => setErrorTask(activeTask)} /></div><div><span>提交时间</span><b>{activeTask.submittedAt}</b></div><div><span>完成时间</span><b>{activeTask.completedAt}</b></div><div><span>运行时长</span><b>{activeTask.duration}</b></div></section>
        <section className="task-detail-section"><header><div><span>CREATIVE BRIEF</span><h2>提示词 / 创作要求</h2></div><button onClick={() => setBriefExpanded(!briefExpanded)}>{briefExpanded ? '收起' : '展开完整内容'}</button></header><p className={briefExpanded ? 'expanded' : ''}>{activeTask.brief}</p></section>
        <section className="task-detail-section"><header><div><span>INPUT</span><h2>上传素材</h2></div></header><div className="task-media-grid inputs"><button onClick={() => setPreviewTask(activeTask)}><img src={activeTask.image} alt="源视频缩略图" /><i><FileVideo size={17} weight="fill" /></i><b>视频 1</b><small>source-video.mp4</small></button>{activeTask.toolId === 'video-replace' && <button onClick={() => setPreviewTask(activeTask)}><img src={furnitureAssets.cabinet} alt="目标素材缩略图" /><i><ImageSquare size={17} weight="fill" /></i><b>目标素材 1</b><small>target-oak-cabinet.png</small></button>}</div></section>
        <section className="task-detail-section"><header><div><span>OUTPUT</span><h2>生成内容</h2></div><button disabled={activeTask.status !== '已完成'} onClick={() => notify('正在下载全部生成结果')}><DownloadSimple size={14} />全部下载</button></header>{activeTask.status === '已完成' ? <div className="task-media-grid results">{Array.from({ length: activeTask.resultCount || 1 }).map((_, index) => <button key={index} onClick={() => setPreviewTask(activeTask)}><img src={index ? furnitureAssets.cabinet : activeTask.image} alt={`生成结果 ${index + 1}`} /><i><Play size={15} weight="fill" /></i><b>结果 {index + 1}</b><small>点击预览 · 可单独下载</small></button>)}</div> : <div className={`task-output-state ${activeTask.status === '失败' ? 'failed' : ''}`}>{activeTask.status === '失败' ? <XCircle size={28} weight="duotone" /> : <SpinnerGap className="spin" size={28} />}<b>{activeTask.status === '失败' ? '任务未生成可用结果' : `正在生成 · ${activeTask.progress}%`}</b><span>{activeTask.status === '失败' ? activeTask.error : '完成后将在此展示全部结果'}</span></div>}</section>
        <section className="task-detail-section"><header><div><span>PARAMETERS</span><h2>输出参数</h2></div></header><div className="parameter-grid"><div><span>模型</span><b>{activeTask.model}</b></div><div><span>画面比例</span><b>{activeTask.ratio}</b></div><div><span>画质</span><b>{activeTask.quality}</b></div><div><span>视频时长</span><b>{activeTask.videoDuration}</b></div><div><span>音频设置</span><b>{activeTask.audio}</b></div><div><span>输出数量</span><b>{activeTask.resultCount || '--'} 个</b></div></div></section>
      </div>
      {previewTask && <div className="task-modal-overlay" onMouseDown={() => setPreviewTask(null)}><section className="media-preview-modal" onMouseDown={(event) => event.stopPropagation()}><header><div><span>MEDIA PREVIEW</span><h3>{previewTask.title}</h3></div><button onClick={() => setPreviewTask(null)}><X size={18} /></button></header><img src={previewTask.image} alt="任务素材大图预览" /><footer><span>00:00 / 00:15</span><button onClick={() => notify('当前结果已开始下载')}><DownloadSimple size={15} />下载当前结果</button></footer></section></div>}
      {errorTask && <TaskErrorModal task={errorTask} onClose={() => setErrorTask(null)} />}
      {deleteTask && <ConfirmDelete task={deleteTask} onClose={() => setDeleteTask(null)} onConfirm={() => { setDeleteTask(null); setActiveTask(null); notify('任务已从个人列表移除'); }} />}
    </main>
  );

  return (
    <main className="task-center-main">
      <header className="task-center-header"><div><p>TASK CENTER</p><h1>任务管理</h1><span>集中查看视频智能替换与去字幕 / 水印任务</span></div><button className="manage-button"><SlidersHorizontal size={16} />管理</button></header>
      <section className="task-filter-card">
        <div className="task-search-row"><label><MagnifyingGlass size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索任务名称或任务 ID" /></label><label className="date-filter"><CalendarBlank size={16} /><input type="date" defaultValue="2026-08-25" /><span>至</span><input type="date" defaultValue="2026-08-29" /></label><select value={toolFilter} onChange={(event) => setToolFilter(event.target.value)}><option>全部功能</option><option>视频智能替换</option><option>去字幕 / 水印</option></select><button onClick={() => { setQuery(''); setToolFilter('全部功能'); setStatusFilter('全部'); }}>重置</button></div>
        <div className="task-status-tabs">{['全部', '生成中', '已完成', '失败'].map((status) => <button className={statusFilter === status ? 'active' : ''} onClick={() => setStatusFilter(status)} key={status}>{status}<span>{counts[status]}</span></button>)}</div>
      </section>
      <section className="task-list-card">
        <header><label><input type="checkbox" checked={filteredTasks.length > 0 && filteredTasks.every((task) => selectedIds.includes(task.id))} onChange={(event) => setSelectedIds(event.target.checked ? filteredTasks.map((task) => task.id) : [])} />选择当前列表</label><div><span>共 {filteredTasks.length} 个任务</span><label><ArrowsDownUp size={14} /><select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option>提交时间</option><option>完成时间</option></select></label></div></header>
        {selectedIds.length > 0 && <div className="batch-action-bar"><b>已选择 {selectedIds.length} 个任务</b><span>{downloadableSelected.length !== selectedIds.length && `${selectedIds.length - downloadableSelected.length} 个任务不可下载`}</span><button disabled={!downloadableSelected.length} onClick={() => notify(`正在打包 ${downloadableSelected.length} 个已完成任务`)}><DownloadSimple size={14} />批量下载</button><button className="danger" disabled={selectedIds.some((id) => tasks.find((task) => task.id === id)?.status === '生成中')} onClick={() => setDeleteTask({ title: `${selectedIds.length} 个所选任务` })}><Trash size={14} />批量删除</button></div>}
        <div className="task-table-head"><span>任务</span><span>功能 / 任务 ID</span><span>提交 / 完成时间</span><span>运行时长</span><span>状态</span><span>生成结果</span></div>
        <div className="task-table-body">{filteredTasks.map((task) => <article key={task.id} onClick={() => setActiveTask(task)}><label onClick={(event) => event.stopPropagation()}><input type="checkbox" checked={selectedIds.includes(task.id)} onChange={() => toggleTask(task.id)} /></label><div className={`task-preview-thumb ${task.status === '生成中' ? 'generating' : task.status === '失败' ? 'failed' : ''}`}>{task.status === '生成中' ? <SpinnerGap className="spin" size={22} /> : task.status === '失败' ? <FileVideo size={24} /> : <img src={task.image} alt={`${task.title}预览图`} />}</div><div className="task-main-copy"><b>{task.title}</b><small>{task.tool}</small></div><div className="task-id-copy"><b>{task.tool}</b><span>{task.id}<button aria-label="复制任务 ID" onClick={(event) => { event.stopPropagation(); navigator.clipboard?.writeText(task.id); notify('任务 ID 已复制'); }}><Copy size={12} /></button></span></div><div className="task-time-copy"><span>{task.submittedAt}</span><small>{task.completedAt}</small></div><b className="task-duration">{task.duration}</b><TaskStatus status={task.status} onError={() => setErrorTask(task)} /><div className="task-result-cell"><b>{task.resultCount ? `${task.resultCount} 个结果` : '--'}</b><span>{task.status === '已完成' && <><button onClick={(event) => { event.stopPropagation(); setActiveTask(task); }}><Eye size={13} />查看</button><button onClick={(event) => { event.stopPropagation(); notify('任务结果已开始下载'); }}><DownloadSimple size={13} />下载</button></>}{task.status === '生成中' && <em>{task.progress}%</em>}</span></div></article>)}</div>
        {!filteredTasks.length && <div className="task-empty"><ListChecks size={30} /><b>当前筛选条件下没有任务</b><button onClick={() => { setQuery(''); setToolFilter('全部功能'); setStatusFilter('全部'); }}>清空筛选</button></div>}
        <footer className="task-pagination"><span>第 1 / 1 页</span><div><button disabled><CaretLeft size={14} /></button><button className="active">1</button><button disabled><CaretRight size={14} /></button></div><label>每页<select value={pageSize} onChange={(event) => setPageSize(event.target.value)}><option>10</option><option>20</option><option>50</option><option>100</option></select>个</label></footer>
      </section>
      {errorTask && <TaskErrorModal task={errorTask} onClose={() => setErrorTask(null)} />}
      {deleteTask && <ConfirmDelete task={deleteTask} onClose={() => setDeleteTask(null)} onConfirm={() => { setDeleteTask(null); setSelectedIds([]); notify('所选任务已从个人列表移除'); }} />}
    </main>
  );
}

function TaskErrorModal({ task, onClose }) {
  return <div className="task-modal-overlay" onMouseDown={onClose}><section className="error-detail-modal" onMouseDown={(event) => event.stopPropagation()}><span><WarningCircle size={24} weight="duotone" /></span><h3>任务处理失败</h3><p>{task.error || '任务未能完成，请稍后重试。'}</p><div><small>技术详情</small><code>{task.errorCode || 'TASK_PROCESSING_FAILED'}</code></div><button onClick={onClose}>我知道了</button></section></div>;
}

function ConfirmDelete({ task, onClose, onConfirm }) {
  return <div className="task-modal-overlay" onMouseDown={onClose}><section className="confirm-delete-modal" onMouseDown={(event) => event.stopPropagation()}><span><Trash size={22} /></span><h3>确认删除任务？</h3><p>“{task.title}”将从个人任务列表中移除，删除后无法在前端恢复。</p><footer><button onClick={onClose}>取消</button><button className="danger" onClick={onConfirm}>确认删除</button></footer></section></div>;
}

export function App() {
  const [currentTool, setCurrentTool] = useState(null);
  const [taskCenter, setTaskCenter] = useState(false);
  const [taskDraft, setTaskDraft] = useState(null);
  const [toast, setToast] = useState('');

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2400);
  };

  const openTool = (tool) => {
    setTaskCenter(false);
    setTaskDraft(null);
    setCurrentTool(tool);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backHome = () => {
    setTaskCenter(false);
    setTaskDraft(null);
    setCurrentTool(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTasks = () => {
    setCurrentTool(null);
    setTaskCenter(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const regenerateTask = (task) => {
    const tool = allTools.find((item) => item.id === task.toolId);
    if (!tool) return;
    setTaskDraft(task);
    setTaskCenter(false);
    setCurrentTool(tool);
    notify('已新建编辑页面并回填上次任务内容，请确认后重新提交');
  };

  const isImage = currentTool && imageTools.some((tool) => tool.id === currentTool.id);

  return (
    <div className="app-shell">
      <Sidebar currentTool={currentTool} isHome={!currentTool && !taskCenter} isTasks={taskCenter} onHome={backHome} onTool={openTool} onTasks={openTasks} notify={notify} />
      {!currentTool && !taskCenter && <HomePage onTool={openTool} onTasks={openTasks} notify={notify} />}
      {taskCenter && <TaskCenter notify={notify} onRegenerate={regenerateTask} />}
      {currentTool && isImage && <ImageWorkbench key={currentTool.id} tool={currentTool} onBack={backHome} onTasks={openTasks} notify={notify} />}
      {currentTool && !isImage && currentTool.id !== 'lip-sync' && <StandardVideoWorkbench key={`${currentTool.id}-${taskDraft?.id || 'new'}`} tool={currentTool} onBack={backHome} onTasks={openTasks} onTool={openTool} notify={notify} initialTask={taskDraft} />}
      {currentTool?.id === 'lip-sync' && <LipSyncWorkbench key={currentTool.id} tool={currentTool} onBack={backHome} onTasks={openTasks} onTool={openTool} notify={notify} />}
      {toast && <div className="toast"><Check size={17} weight="bold" />{toast}</div>}
    </div>
  );
}
