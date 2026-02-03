use wasm_bindgen::prelude::*;
use std::collections::HashMap;
use serde::Serialize;

#[derive(Serialize)]
struct AnalysisResult {
    word_count: usize,
    char_count: usize,
    line_count: usize,
    longest_word: String,
    shortest_word: String,
    frequency: HashMap<String, usize>,
}

#[wasm_bindgen]
pub fn analyze_text(input: &str) -> JsValue {
    let mut frequency: HashMap<String, usize> = HashMap::new();
    let mut longest_word = "";
    let mut shortest_word = "";
    let mut word_count = 0;

    for word in input.split_whitespace() {
        word_count += 1;

        let lower = word.to_lowercase();
        *frequency.entry(lower).or_insert(0) += 1;

        if word.len() > longest_word.len() {
            longest_word = word;
        }

        if shortest_word.is_empty() || word.len() < shortest_word.len() {
            shortest_word = word;
        }
    }

    let result = AnalysisResult {
        word_count,
        char_count: input.chars().count(),
        line_count: input.lines().count(),
        longest_word: longest_word.to_string(),
        shortest_word: shortest_word.to_string(),
        frequency,
    };

    serde_wasm_bindgen::to_value(&result).unwrap()
}
