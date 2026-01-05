export function evaluateKostcikAnswers(
  noSoal: number,
  answerStat: number,
  G: number,
  L: number,
  I: number,
  T: number,
  V: number,
  S: number,
  R: number,
  D: number,
  C: number,
  E: number,
  N: number,
  A: number,
  P: number,
  X: number,
  B: number,
  O: number,
  Z: number,
  K: number,
  F: number,
  W: number,
  positionRole: string,
) {
  switch (noSoal - 1) {
    case 1:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 2:
      if (answerStat == 1) {
        A++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 3:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        P++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 4:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        X++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 5:
      if (answerStat == 1) {
        B++;
      } else if (answerStat == 0) {
        X++;
      }
      break;

    case 6:
      if (answerStat == 1) {
        O++;
      } else if (answerStat == 0) {
        B++;
      }
      break;

    case 7:
      if (answerStat == 1) {
        Z++;
      } else if (answerStat == 0) {
        O++;
      }
      break;

    case 8:
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        Z++;
      }
      break;

    case 9:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        K++;
      }
      break;

    case 10:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        F++;
      }
      break;

    case 11:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 12:
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 13:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        P++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 14:
      if (answerStat == 1) {
        X++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 15:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        B++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 16:
      if (answerStat == 1) {
        O++;
      } else if (answerStat == 0) {
        X++;
      }
      break;

    case 17:
      if (answerStat == 1) {
        Z++;
      } else if (answerStat == 0) {
        B++;
      }
      break;

    case 18:
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        O++;
      }
      break;

    case 19:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        Z++;
      }
      break;

    case 20:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        K++;
      }
      break;

    case 21:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 22:
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 23:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 24:
      if (answerStat == 1) {
        X++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 25:
      if (answerStat == 1) {
        B++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 26:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        O++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 27:
      if (answerStat == 1) {
        Z++;
      } else if (answerStat == 0) {
        X++;
      }
      break;

    case 28:
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        B++;
      }
      break;

    case 29:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        O++;
      }
      break;

    case 30:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        Z++;
      }
      break;

    case 31:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        R++;
      }
      break;

    case 32:
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 33:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 34:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        T++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 35:
      if (answerStat == 1) {
        B++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 36:
      if (answerStat == 1) {
        O++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 37:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        Z++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 38:
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        X++;
      }
      break;

    case 39:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        B++;
      }
      break;

    case 40:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        O++;
      }
      break;

    case 41:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        S++;
      }
      break;

    case 42:
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        R++;
      }
      break;

    case 43:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 44:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        T++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 45:
      if (answerStat == 1) {
        V++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 46:
      if (answerStat == 1) {
        O++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 47:
      if (answerStat == 1) {
        Z++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 48:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 49:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        X++;
      }
      break;

    case 50:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        B++;
      }
      break;

    case 51:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        V++;
      }
      break;

    case 52:
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        S++;
      }
      break;

    case 53:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        R++;
      }
      break;

    case 54:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        T++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 55:
      if (answerStat == 1) {
        V++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 56:
      if (answerStat == 1) {
        S++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 57:
      if (answerStat == 1) {
        Z++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 58:
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 59:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 60:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        X++;
      }
      break;

    case 61:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        T++;
      }
      break;

    case 62:
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        V++;
      }
      break;

    case 63:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        S++;
      }
      break;

    case 64:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        T++;
      } else if (answerStat == 0) {
        R++;
      }
      break;

    case 65:
      if (answerStat == 1) {
        V++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 66:
      if (answerStat == 1) {
        S++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 67:
      if (answerStat == 1) {
        R++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 68:
      if (answerStat == 1) {
        K++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 69:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 70:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        P++;
      }
      break;

    case 71:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        I++;
      }
      break;

    case 72:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        T++;
      }
      break;

    case 73:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        V++;
      }
      break;

    case 74:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        T++;
      } else if (answerStat == 0) {
        S++;
      }
      break;

    case 75:
      if (answerStat == 1) {
        V++;
      } else if (answerStat == 0) {
        R++;
      }
      break;

    case 76:
      if (answerStat == 1) {
        S++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 77:
      if (answerStat == 1) {
        R++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 78:
      if (answerStat == 1) {
        D++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 79:
      if (answerStat == 1) {
        F++;
      } else if (answerStat == 0) {
        N++;
      }
      break;

    case 80:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        A++;
      }
      break;

    case 81:
      if (answerStat == 1) {
        G++;
      } else if (answerStat == 0) {
        L++;
      }
      break;

    case 82:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        L++;
      } else if (answerStat == 0) {
        I++;
      }
      break;

    case 83:
      if (positionRole == "Staff") {
        break;
      }

      if (answerStat == 1) {
        I++;
      } else if (answerStat == 0) {
        T++;
      }
      break;

    case 84:
      if (positionRole == "Staff") {
        break;
      }
      if (answerStat == 1) {
        T++;
      } else if (answerStat == 0) {
        V++;
      }
      break;

    case 85:
      if (answerStat == 1) {
        V++;
      } else if (answerStat == 0) {
        S++;
      }
      break;

    case 86:
      if (answerStat == 1) {
        S++;
      } else if (answerStat == 0) {
        R++;
      }
      break;

    case 87:
      if (answerStat == 1) {
        R++;
      } else if (answerStat == 0) {
        D++;
      }
      break;

    case 88:
      if (answerStat == 1) {
        D++;
      } else if (answerStat == 0) {
        C++;
      }
      break;

    case 89:
      if (answerStat == 1) {
        C++;
      } else if (answerStat == 0) {
        E++;
      }
      break;

    case 90:
      if (answerStat == 1) {
        W++;
      } else if (answerStat == 0) {
        N++;
      }
      break;
    default:
      break;
  }
}
