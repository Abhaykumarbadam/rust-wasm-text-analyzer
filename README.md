# Rust + WebAssembly Text Analyzer

A high-performance text analysis tool built with Rust and compiled to WebAssembly for seamless browser integration. This project demonstrates the integration of Rust's performance and safety with web technologies.

![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)
![WebAssembly](https://img.shields.io/badge/WebAssembly-654FF0?style=for-the-badge&logo=webassembly&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## Features

- **Real-time Text Analysis**: Analyze text with near-native performance
- **Comprehensive Metrics**:
  - Total word count
  - Character count
  - Line count
  - Longest and shortest words
  - Word frequency distribution
  - Unique word count
- **Zero Backend Required**: All processing runs in the browser
- **High Performance**: WebAssembly provides native-like execution speed
- **Modern UI**: Clean, responsive, and professional interface
- **Export Functionality**: Download analysis results as JSON

## Why Rust + WebAssembly?

- **Performance**: WebAssembly executes at near-native speed, significantly faster than JavaScript for compute-intensive operations
- **Safety**: Rust's memory safety guarantees prevent common bugs and vulnerabilities
- **Portability**: Write once in Rust, deploy anywhere JavaScript runs
- **Optimized Size**: WebAssembly binaries are compact and efficient
- **Browser Support**: WebAssembly is supported by all major modern browsers

## Prerequisites

Before you begin, ensure you have the following installed on your system:

### 1. Install Rust

Rust is the foundation of this project. Follow these steps:

**Windows:**
```bash
# Download and run rustup-init.exe from https://rustup.rs/
# Or use PowerShell:
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

**macOS/Linux:**
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

After installation, restart your terminal and verify:
```bash
rustc --version
cargo --version
```

### 2. Install wasm-pack

`wasm-pack` is your one-stop shop for building, testing, and publishing Rust-generated WebAssembly.

```bash
cargo install wasm-pack
```

Verify installation:
```bash
wasm-pack --version
```

### 3. Install Node.js (Optional but Recommended)

For running a local development server:
- Download from [nodejs.org](https://nodejs.org/) (LTS version recommended)
- Or use a version manager like `nvm` or `fnm`

Verify installation:
```bash
node --version
npm --version
```

## Getting Started

### Option 1: Clone This Project

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/rust-wasm-text-analyzer.git
cd rust-wasm-text-analyzer

# Build the WebAssembly package
wasm-pack build --target web

# Serve the project using the included Python server script
python serve.py

# Ctrl+Click the link in terminal: http://localhost:8080/web/
```

### Option 2: Create Your Own Project from Scratch

Follow this step-by-step guide to create a similar project:

#### Step 1: Create a New Rust Project

```bash
# Create a new library project
cargo new --lib text-analyzer
cd text-analyzer
```

#### Step 2: Configure Cargo.toml

Edit `Cargo.toml`, You can find the complete code for these file in this repository.
**Understanding the dependencies:**
- `wasm-bindgen`: Bridge between Rust and JavaScript
- `serde`: Serialization/deserialization framework
- `serde-wasm-bindgen`: Convert Rust types to JavaScript objects

#### Step 3: Write Your Rust Code

Create `src/lib.rs`,You can find the complete code for these file in this repository.

**Code Explanation:**
- `#[wasm_bindgen]`: Macro that marks the function as callable from JavaScript
- `#[derive(Serialize)]`: Enables automatic serialization to JSON format
- `JsValue`: Represents a JavaScript value that can be passed between Rust and JavaScript

#### Step 4: Build the WebAssembly Package

```bash
wasm-pack build --target web
```

This creates a `pkg/` directory with:
- `text_analyzer.js`: JavaScript glue code
- `text_analyzer_bg.wasm`: Compiled WebAssembly binary
- `text_analyzer.d.ts`: TypeScript definitions

#### Step 5: Create the Web Interface

Create a `web/` directory:

```bash
mkdir web
cd web
```

Create `web/index.html`, `web/index.js`, and `web/styles.css` files in your web directory. You can find the complete code for these files in this repository.

#### Step 6: Run Your Project

```bash
# From the project root, make sure the WASM is built
wasm-pack build --target web

# Serve using Python (recommended)
python serve.py
# Ctrl+Click the link: http://localhost:8080/web/

# Or serve with Node.js
cd web
npx serve
# Open http://localhost:3000
```

## 🏗️ Project Structure

```
text-analyzer/
├── Cargo.toml          # Rust project configuration
├── serve.py            # Python development server script
├── src/
│   └── lib.rs          # Rust source code
├── pkg/                # Generated WebAssembly package (after build)
│   ├── text_analyzer.js
│   ├── text_analyzer_bg.wasm
│   └── ...
├── web/                # Web frontend
│   ├── index.html
│   ├── index.js
│   └── styles.css
└── target/             # Rust build artifacts
```

## 🛠️ Development Workflow
Start Development Server
```bash
# Quick start - builds and serves in one go
python serve.py
# Ctrl+Click: http://localhost:8080/web/
```


## 📚 Learning Resources

### Rust Resources
- [The Rust Book](https://doc.rust-lang.org/book/) - Official Rust guide
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/) - Learn by examples
- [Rustlings](https://github.com/rust-lang/rustlings) - Interactive exercises

### WebAssembly Resources
- [Rust and WebAssembly Book](https://rustwasm.github.io/docs/book/) - Complete guide
- [MDN WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly) - Web docs

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Built with 💻 and ☕ using Rust and WebAssembly

## 🌟 Acknowledgments

- [Rust](https://www.rust-lang.org/) - The language
- [wasm-bindgen](https://github.com/rustwasm/wasm-bindgen) - The bridge
- [wasm-pack](https://github.com/rustwasm/wasm-pack) - The build tool