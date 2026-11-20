import { v4 as uuidv4 } from "uuid";

interface customColumnProps {
  title: string;
  desc: string;
  minScore: any;
  userScore: any;
}

export default function CustomTableColumn({
  title,
  desc,
  minScore,
  userScore,
}: customColumnProps) {
  if (userScore > 7) {
    userScore = 7;
  } else if (userScore < 1) {
    userScore = 1;
  }

  if (minScore > 7) {
    minScore = 7;
  } else if (minScore < 1) {
    minScore = 1;
  }

  return (
    <tr className="hover:bg-gray-50 border-black" key={uuidv4()}>
      <td
        className="py-3 px-4 border-l border-b border-r border-black font-medium"
        key={uuidv4()}
      >
        {title}
      </td>
      <td
        className="py-3 px-4 border-b border-r border-black font-medium"
        key={uuidv4()}
      >
        <p>{desc}</p>
      </td>
      {[1, 2, 3, 4, 5, 6, 7].map((scale) => (
        <td
          className={
            "py-3 px-4 border border-black " +
            (minScore == scale ? "bg-gray-300" : "")
          }
          key={uuidv4()}
        >
          <p className="font-bold">{userScore == scale ? "X" : ""}</p>
        </td>
      ))}
    </tr>
  );
}
