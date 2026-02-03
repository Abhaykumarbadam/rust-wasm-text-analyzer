import init, { analyze_text } from "../pkg/text_analyzer.js";

let wasmInitialized = false;
let lastResult = null;

// Initialize functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Attach event listeners
  const analyzeBtn = document.getElementById('analyzeBtn');
  const clearBtn = document.getElementById('clearBtn');
  const loadSampleBtn = document.getElementById('loadSampleBtn');
  
  if (analyzeBtn) analyzeBtn.addEventListener('click', runAnalysis);
  if (clearBtn) clearBtn.addEventListener('click', clearAll);
  if (loadSampleBtn) loadSampleBtn.addEventListener('click', loadSampleText);
  
  // Attach export button listener when it exists (after analysis)
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', exportResults);
  }
});

async function runAnalysis() {
  if (!wasmInitialized) {
    await init();
    wasmInitialized = true;
  }

  const input = document.getElementById("textInput").value;
  
  if (!input.trim()) {
    showToast("Please enter some text to analyze", "warning");
    return;
  }

  const btn = document.getElementById("analyzeBtn");
  btn.disabled = true;
  btn.textContent = "Analyzing...";

  setTimeout(() => {
    try {
      const result = analyze_text(input);
      lastResult = result;
      displayResults(result);
      showToast("Analysis completed successfully", "success");
    } catch (error) {
      showToast("Analysis failed: " + error.message, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Analyze Text";
    }
  }, 100);
}

function clearAll() {
  document.getElementById("textInput").value = "";
  document.getElementById("outputSection").style.display = "none";
  lastResult = null;
  showToast("Text cleared", "info");
}

function loadSampleText() {
  const sampleText = `WebAssembly (abbreviated Wasm) is a binary instruction format for a stack-based virtual machine. Wasm is designed as a portable compilation target for programming languages, enabling deployment on the web for client and server applications.

WebAssembly aims to execute at native speed by taking advantage of common hardware capabilities available on a wide range of platforms. WebAssembly describes a memory-safe, sandboxed execution environment that may even be implemented inside existing JavaScript virtual machines.

When embedded in the web, WebAssembly will enforce the same-origin and permissions security policies of the browser. The language is designed to be pretty-printed in a textual format for debugging, testing, experimenting, optimizing, learning, teaching, and writing programs by hand.`;
  
  document.getElementById("textInput").value = sampleText;
  showToast("Sample text loaded", "info");
}

function exportResults() {
  if (!lastResult) {
    showToast("No results to export", "warning");
    return;
  }

  const dataStr = JSON.stringify(lastResult, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "text_analysis_results.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Results exported successfully", "success");
}

function displayResults(result) {
  const statsGrid = document.getElementById("statsGrid");
  const frequencyList = document.getElementById("frequencyList");
  const frequencyContainer = document.getElementById("frequencyContainer");
  const rawDataSection = document.getElementById("rawDataSection");
  const rawJson = document.getElementById("rawJson");
  const outputSection = document.getElementById("outputSection");

  // Display statistics cards
  statsGrid.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Word Count</div>
      <div class="stat-value">${result.word_count.toLocaleString()}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Character Count</div>
      <div class="stat-value">${result.char_count.toLocaleString()}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Line Count</div>
      <div class="stat-value">${result.line_count.toLocaleString()}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Longest Word</div>
      <div class="stat-value word-value">${result.longest_word || "N/A"}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Shortest Word</div>
      <div class="stat-value word-value">${result.shortest_word || "N/A"}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Unique Words</div>
      <div class="stat-value">${Object.keys(result.frequency).length.toLocaleString()}</div>
    </div>
  `;

  // Display word frequency
  const sortedFreq = Object.entries(result.frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  if (sortedFreq.length > 0) {
    const maxCount = sortedFreq[0][1];
    frequencyList.innerHTML = sortedFreq.map(([word, count], index) => `
      <div class="frequency-item">
        <div class="frequency-info">
          <span class="rank">${index + 1}</span>
          <span class="word">${word}</span>
          <span class="count">${count}</span>
        </div>
        <div class="frequency-bar-container">
          <div class="frequency-bar" style="width: ${(count / maxCount) * 100}%"></div>
        </div>
      </div>
    `).join('');
    frequencyContainer.style.display = 'block';
  } else {
    frequencyContainer.style.display = 'none';
  }

  // Display raw JSON
  rawJson.textContent = JSON.stringify(result, null, 2);
  rawDataSection.style.display = 'block';

  // Show output section
  outputSection.style.display = 'block';
  
  // Attach export button listener after it's in the DOM
  const exportBtn = document.getElementById('exportBtn');
  if (exportBtn) {
    exportBtn.onclick = exportResults;
  }
  
  outputSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showToast(message, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast toast-${type} show`;
  
  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}
