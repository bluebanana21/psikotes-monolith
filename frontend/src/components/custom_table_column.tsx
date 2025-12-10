interface customColumnProps {
  title: string;
  desc: string;
  minScore: any
  userScore: any;
}

export default function CustomTableColumn({ title, desc, minScore, userScore }: customColumnProps) {
  return (
    <>
      <tr className="hover:bg-gray-50">
        <td className="py-3 px-4 border-b border-gray-200 font-medium">{title}</td>

        {[1, 2, 3, 4, 5, 6, 7].map(scale => (
          <td className={"py-3 px-4 border-b border-gray-200 " + (minScore == scale ? 'bg-gray-200' : '')}>
            {userScore == scale ? 'X' : ''}
            {}
          </td>
        ))}

      </tr>
      <tr>
        <td className="py-3 px-4 border-b border-gray-200 font-medium">
          <p>{desc}</p>
        </td>
      </tr>
    </>
  )
}
