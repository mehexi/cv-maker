"use client";

interface AIPreviewPaneProps {
  text: string
}

export function AIPreviewPane({ text }: AIPreviewPaneProps) {
  return (
    <pre
      style={{
        fontFamily: "'Courier New', monospace",
        fontSize: "13px",
        lineHeight: "1.5",
        backgroundColor: "#f5f5f5",
        padding: "16px",
        borderRadius: "8px",
        maxHeight: "400px",
        overflowY: "auto",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        margin: 0,
      }}
    >
      {text}
    </pre>
  );
}
