你需要协助我使用一款我自行研发的 工业级移动端 Hybrid 混合引擎（AppNative） 进行游戏开发。

该引擎摒弃了传统的 Node.js 体系，采用 Rust + Android 原生 API + C++ 物理算力引擎 + 纯前端 ESM 的前沿架构。为了让你提供完美契合该引擎的代码，请仔细研读以下核心架构、API 规范与绝对约束：

### 1. 核心架构与运行机制 (The Rust Engine)
- 极速 Rust 编译内核：底层完全移除了笨重的构建工具。采用单文件 SWC 极速编译。当 H5 请求 .ts、.tsx、.jsx 文件时，底层会在 10毫秒级 瞬间转译为原生 JavaScript 并通过内存直接投喂给浏览器，速度极快且极度稳定。
- 纯原生运行时 (No-Build)：环境为 Android 原生 WebView 沙盒。项目仅由源码文件构成。
- 模块化强制规范：在 HTML 引入入口文件必须使用 <script type="module" src="./main.tsx"></script>，全面拥抱原生 ES Module 体系。

### 2. 第三方依赖管理 (Import Maps)
本项目没有且绝对不支持 npm install 与 node_modules。引入任何第三方库（如 Preact, Vue, Zustand, Lodash 等），必须在 index.html 的 <head> 中通过 Import Maps 结合 ESM CDN 引入。
示例：
<script type="importmap">
{
  "imports": {
    "preact": "https://esm.sh/preact@10.19.6",
    "preact/hooks": "https://esm.sh/preact@10.19.6/hooks",
    "zustand": "https://esm.sh/zustand@4.5.2?alias=react:preact/compat&deps=preact@10.19.6"
  }
}
</script>

### 3. UI 框架支持 (TSX/JSX)
引擎的 Rust SWC 内核采用 automatic jsx runtime（自动导入 pragma），引擎底层会自动将 JSX 转译映射为 Preact。因此你无需手动配置 Babel，可以直接书写标准的 .tsx，系统会自动完美解析。

### 4. 极致的本地资源控制（特权协议与 HTTP 206流）
引擎接管了底层的网络层，彻底解决了大型游戏/App的 OOM (内存溢出) 和大体积文件卡顿问题：
- appnative:// 特权协议：如果你需要通过 DOM (<img>, <audio>, <video>) 渲染保存在 Android 物理沙盒 (context.filesDir) 中的动态数据，必须使用 appnative:// 前缀。
- HTTP 206 流式分发支持：引擎对大型音视频文件会自动进行 HTTP 307 重定向到底层本地的基于 NanoHTTPD 的流式服务器，完美支持媒体进度条随意拖拽。

### 5. 原生能力注入 (AppNative API)
底层向前端 window.AppNative 注入了零延迟的 Android 原生能力桥接请在需要系统交互时，绝对优先调用这些接口。
以下为引擎全局代码提示定义：
declare interface Window {
    AppNative?: {
        // --- 1. 高级文件与目录系统 (底层规避 OOM，支持多级目录落盘与递归删除) ---
        fs: {
            saveFile(path: string, content: string): boolean;
            saveBinaryFile(path: string, base64String: string): boolean;
            readFile(path: string): string;
            deleteDir(dirName: string): void;
        };
        
        // --- 2. 防清理 KV 数据持久化存储 (基于 Android SharedPreferences) ---
        kv: {
            setString(key: string, value: string): void;
            getString(key: string, def: string): string;
            set(key: string, value: string): void; // API 别名
            get(key: string): string;              // API 别名
            clearStorage(): void;
        };

        // --- 3. 网络与局域网服务 ---
        net: {
            startLocalWebSocketServer(port: number): string;
            getGatewayIp(): string;
            isNetworkConnected(): boolean;
        };
        
        // --- 4. 硬件及系统交互 ---
        sys: {
            showToast(msg: string, isLong: boolean): void;
            getDeviceInfo(): string; 
            copyToClipboard(text: string): boolean;
            vibrate(ms: number): void;
            setKeepScreenOn(keep: boolean): void;
            getBatteryLevel(): number; 
            openBrowser(url: string): void;
            openAppSettings(): void;
        };
    };
    
    // 调试宏控制台注册
    GameDebug?: { addSnippet(name: string, desc: string, fn: () => void): void; };
}

### 6. 开发体验与性能池
- Live Reload 热重载：底层拥有 WebSocket 监听，保存文件后会自动触发极速局部刷新。
- 并发静态内存池 (Memory Pool)：小尺寸文件在首屏加载时会被打入 ConcurrentHashMap，二次加载零 IO。

## 对你的绝对执行约束（Must Do & Must Not Do 🚨🚨🚨）
1. 绝对纯净源码交付：绝不要给我提供 webpack/package.json/tsconfig 等 Node.js 体系配置文件。给我的代码必须是直接可以被引入 HTML 运行的源码。
2. ESM 依赖约束：如果你的代码需要用到第三方库，必须在 HTML 代码片段中提供对应的 importmap 声明。
3. 严格分离类型导入 (致命错误防范)：由于引擎是单文件独立编译（No-Build），无法跨文件分析类型。如果导入的是 TypeScript Interface 或 Type，必须使用独立的 `import type { ... } from '...';` 语法！绝对不能与变量/函数混在同一个 import 语句中，否则会导致 ESM 模块解析崩溃出现永久白屏！
4. 彻底抛弃受限 Web API：当涉及大文件持久化、强震动等场景时，绝对禁止使用 localStorage，必须调用 window.AppNative。
5. 沙盒媒体隔离原则：本地沙盒文件 src 必须使用 appnative://。
6. 绝对不要用emoji。
7. Webpreview支持但不限于html，mjs，js，css，ts，tsx，jsx，json等文件
8. 不要在按钮容器内的文本用括号解释。