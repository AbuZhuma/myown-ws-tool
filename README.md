## ccwc

**ccwc** is a minimal Node.js implementation of the Unix `wc` utility.
It counts:

* Lines (`-l`)
* Words (`-w`)
* Bytes (`-c`)
* Characters (`-m`)

It can work with both files and standard input (`stdin`).

---

## 🚀 Installation

1. Clone the repository:

```bash
git clone https://github.com/AbuZhuma/myown-ws-tool.git
cd myown-ws-tool
```

2. Make the CLI command globally available:

```bash
npm link
```

Now you can run `ccwc` directly in the terminal.

---

## ⚡ Usage

### 1. With a file

```bash
ccwc -l test.txt   # count lines
ccwc -w test.txt   # count words
ccwc -c test.txt   # count bytes
ccwc -m test.txt   # count characters
ccwc test.txt      # default: counts lines, words, and bytes
```

### 2. Using standard input (stdin)

```bash
cat test.txt | ccwc -l
echo "hello world" | ccwc -w
```

### 3. Manual input

```bash
ccwc -w
```

Then type your text and finish with **Ctrl+D** (Linux/Mac) to process the input.

## 💡 Supported Options

| Option      | What it counts                                       |
| ----------- | ---------------------------------------------------- |
| `-l`        | Lines (counted by `\n`)                              |
| `-w`        | Words (separated by whitespace)                      |
| `-c`        | Bytes (file size in bytes)                           |
| `-m`        | Characters (including spaces and Unicode characters) |
| (no option) | Will run all commands                                |
