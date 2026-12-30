import { SolidityLine } from './SolidityLine'
export function UnitSourceView({
  source,
  startLine,
}: {
  source: string
  startLine: number
}) {
  const lines = source.split('\n')
  return (
    <div className="overflow-x-auto bg-surface-primary font-mono text-[11px] leading-[18px]">
      <table className="border-collapse">
        <tbody>
          {lines.map((line, i) => (
            <tr key={i} className="align-top">
              <td className="w-12 min-w-12 select-none pr-3 text-right text-secondary">
                {startLine + i}
              </td>
              <td className="whitespace-pre pr-3">
                <SolidityLine text={line} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
