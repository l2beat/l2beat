// Keep highlighting purely presentational. React escapes every source token.
const tokens =
  /(\/\/.*|\/\*.*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:function|event|emit|contract|abstract|interface|library|constructor|returns|return|error|revert|require|if|else|for|while|modifier|mapping|struct|enum|is|using|pragma|import|external|internal|public|private|pure|view|payable|memory|storage|calldata|override|virtual|immutable|constant|indexed|address|bool|string|bytes\d*|u?int\d*|true|false|0x[\da-fA-F]+|\d+)\b)/g

export function SolidityLine({ text }: { text: string }) {
  return (
    <>
      {(text || ' ').split(tokens).map((token, i) =>
        i % 2 === 0 ? (
          token
        ) : (
          <span
            key={i}
            className={
              token.startsWith('/')
                ? 'text-secondary italic'
                : /^["'0-9]/.test(token)
                  ? 'text-warning'
                  : 'text-link'
            }
          >
            {token}
          </span>
        ),
      )}
    </>
  )
}
