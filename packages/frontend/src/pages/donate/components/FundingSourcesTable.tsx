import { fundingSources } from '../DonatePage'

export function FundingSourcesTable() {
  return (
    <div className="@container mt-4 overflow-x-auto pb-3">
      <table>
        <thead>
          <tr className="h-8 border-divider border-b pt-2 pb-2.5 text-left font-medium text-[13px] text-primary uppercase">
            <th className="@2xl:min-w-[200px] lg:min-w-[300px]">
              Source / project
            </th>
            <th className="@2xl:pl-4">Tier</th>
            <th className="@max-2xl:hidden @2xl:pl-4">Description</th>
          </tr>
        </thead>
        <tbody>
          {fundingSources.map((item) => (
            <tr
              key={item.source}
              className="h-14 border-divider border-b text-base last:border-b-0"
            >
              <td className="py-2 pr-4">
                {item.source}
                <div className="mt-1 @2xl:hidden text-paragraph-14 text-secondary">
                  {item.description}
                </div>
              </td>
              <td className="whitespace-nowrap @2xl:px-4 py-2 align-top @2xl:align-middle">
                {item.tier}
              </td>
              <td className="@max-2xl:hidden @2xl:px-4 py-2">
                {item.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
