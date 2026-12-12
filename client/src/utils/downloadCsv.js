const downloadCsv = (filename, headers, rows) => {
    const escapeCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`
    const content = [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\r\n")
    const url = URL.createObjectURL(new Blob([`\uFEFF${content}`], { type: "text/csv;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
}

export default downloadCsv
