import { Parser } from "expr-eval-fork";

const parser = new Parser();

function evalCondition(
  expression: string | null,
  ctx: Record<string, number>,
): boolean {
  if (!expression) return false;
  try {
    return Boolean(parser.evaluate(expression, ctx));
  } catch (err) {
    throw new Error(`Invalid condition "${expression}": ${err}`);
  }
}

export function evaluate(userId: any, positionData: any, userScores: any) {
  let assessment: string = "";
  let unmetStandards = 0;
  if (isNaN(userId)) {
    throw new Error(`failed to get userId`);
  }

  console.log(
    `userId: ${userId}\npositionData thing: ${JSON.stringify(positionData.data)}\nscores: ${userScores}`,
  );

  console.log(`--------- Current Assessment : ${assessment} ---------`);

  const { scale, ...rest } = userScores;
  const {
    id,
    positionName,
    positionRole,
    KUStandard,
    DTStandard,
    ...restOfStandards
  } = positionData.data;

  const positionWconditions = { ...positionData.data };
  console.log("pWc: ", positionWconditions);

  for (const [key, value] of Object.entries(rest)) {
    console.log(`${key} = ${value}`);

    // only checks scores that arent null i.e L, P, and I
    // If evaluating for Staff position
    if (value !== null) {
      if (value! < restOfStandards[`${key}Standard`]) {
        console.log(
          `user score of ${key} dit not meet the ${key} standard which is ${restOfStandards[`${key}Standard`]}`,
        );
        unmetStandards++;
      }
    }
  }

  const ctx: Record<string, number> = {
    kecerdasanUmum: Number(userScores.kecerdasanUmum),
    dayaTangkap: Number(userScores.dayaTangkap),
    A: Number(userScores.A),
    B: Number(userScores.B),
    C: Number(userScores.C),
    D: Number(userScores.D),
    E: Number(userScores.E),
    F: Number(userScores.F),
    G: Number(userScores.G),
    I: Number(userScores.I),
    K: Number(userScores.K),
    L: Number(userScores.L),
    N: Number(userScores.N),
    O: Number(userScores.O),
    P: Number(userScores.P),
    R: Number(userScores.R),
    S: Number(userScores.S),
    T: Number(userScores.T),
    V: Number(userScores.V),
    W: Number(userScores.W),
    X: Number(userScores.X),
    Z: Number(userScores.Z),
    KUStandard: Number(KUStandard),
    DTStandard: Number(DTStandard),
    unmetStandards,
  };

  console.log("TD1: ", positionWconditions.TD1);
  console.log("TD2: ", positionWconditions.TD2);
  console.log("DI1: ", positionWconditions.DI1);
  console.log("DI2: ", positionWconditions.DI2);
  console.log("DS1: ", positionWconditions.DS1);
  console.log("DS2: ", positionWconditions.DS2);

  const rules = [
    {
      label: "Tidak disarankan",
      exprs: [positionWconditions.TD1, positionWconditions.TD2],
    },
    {
      label: "Dipertimbangkan",
      exprs: [positionWconditions.DI1, positionWconditions.DI2],
    },
    {
      label: "Disarankan",
      exprs: [positionWconditions.DS1, positionWconditions.DS2],
    },
  ];

  const match = rules.find((rule) =>
    rule.exprs.some((expr) => evalCondition(expr, ctx)),
  );

  if (!match) {
    throw new Error(`No assessment condition matched for user ${userId}`);
  }

  return (assessment = match.label);
}
