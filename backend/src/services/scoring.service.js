import db from "../config/database.conf.ts";
import { evaluateKostcikAnswers } from "../scripts/createKostickResults.ts";
import { broadcastUpdate } from "../server/index.ts";
import { dbMiscService } from "./database/db.misc.service.ts";
import { dbPositionsService } from "./database/db.positions.service.ts";
import { dbResultsService } from "./database/db.results.service.ts";
import { dbSurveyService } from "./database/db.survey.service.ts";
import { dbUserService } from "./database/db.user.service.ts";
import { evalService } from "./eval.service.ts";
const sum = (obj) => {
    var sum = 0;
    for (var el in obj) {
        if (obj.hasOwnProperty(el)) {
            sum += parseFloat(obj[el]);
        }
    }
    return sum;
};
export class scoringService {
    static async createKostickResults(rawResults, userId) {
        const userData = await dbUserService.getUserById(userId);
        const positionData = await dbPositionsService.getPositionById(userData.positionId);
        const positionRole = positionData.positionRole;
        return new Promise((resolve, reject) => {
            // Initialize scores object
            let scores = {
                G: 0,
                L: 0,
                I: 0,
                T: 0,
                V: 0,
                S: 0,
                R: 0,
                D: 0,
                C: 0,
                E: 0,
                N: 0,
                A: 0,
                P: 0,
                X: 0,
                B: 0,
                O: 0,
                Z: 0,
                K: 0,
                F: 0,
                W: 0,
            };
            let answerData = rawResults.results;
            if (typeof answerData === "string") {
                try {
                    answerData = JSON.parse(answerData);
                }
                catch (error) {
                    reject(new Error("failed to parse answer Data"));
                    return;
                }
            }
            if (!userId || isNaN(userId)) {
                reject(new Error("user id not found"));
                return;
            }
            if (!Array.isArray(answerData)) {
                reject(new Error("Results data is not an array"));
                return;
            }
            const query = `insert into kostickresults(userId, G, L, I, T, V, S, R, D, C, E, N, A, P, X, B, O, Z, K, F, W) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;
            const staffQuery = `insert into kostickresults(userId, G, T, V, S, R, D, C, E, N, A, X, B, O, Z, K, F, W) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`;
            Promise.all(answerData.map(async (answer) => {
                if (answer.questionChoiceId) {
                    const noSoal = await dbSurveyService.getNosoalOverallByChoiceQuestionId(answer.questionChoiceId);
                    const questionChoice = await dbSurveyService.getQuestionChoiceById(answer.questionChoiceId);
                    const answerStat = questionChoice.status;
                    console.log(`noSoal is ${noSoal}`);
                    scores = evaluateKostcikAnswers(noSoal, answerStat, scores, positionRole);
                }
            }))
                .then(() => {
                console.log(`---------- Sum of scores ${sum(scores)}------------`);
                if (sum(scores) < 64) {
                    console.log(`Sum of ALL answered questions is ${sum(scores)}`);
                    reject(new Error("Answer all questions first"));
                }
                if (positionRole == "Staff") {
                    console.log("evaluating for Staff role");
                    db.query(staffQuery, [
                        userId,
                        scores.G,
                        scores.T,
                        scores.V,
                        scores.S,
                        scores.R,
                        scores.D,
                        scores.C,
                        scores.E,
                        scores.N,
                        scores.A,
                        scores.X,
                        scores.B,
                        scores.O,
                        scores.Z,
                        scores.K,
                        scores.F,
                        scores.W,
                    ], (err, results) => {
                        if (err) {
                            reject(err);
                        }
                        else {
                            resolve(results);
                        }
                    });
                }
                else {
                    console.log("evaluating for Leadership role");
                    db.query(query, [
                        userId,
                        scores.G,
                        scores.L,
                        scores.I,
                        scores.T,
                        scores.V,
                        scores.S,
                        scores.R,
                        scores.D,
                        scores.C,
                        scores.E,
                        scores.N,
                        scores.A,
                        scores.P,
                        scores.X,
                        scores.B,
                        scores.O,
                        scores.Z,
                        scores.K,
                        scores.F,
                        scores.W,
                    ], (err, results) => {
                        if (err) {
                            reject(err);
                        }
                        else {
                            resolve(results);
                        }
                    });
                }
            })
                .then(async () => {
                await evalService.getUserAssessment(userId);
                console.info("GOT USER ASSESSMENT");
                const kostickCount = await dbMiscService.getFinishedKostickCount();
                broadcastUpdate("KOSTCIK_COUNT", {
                    success: true,
                    message: "got kostick count",
                    data: kostickCount,
                });
                const userScores = await dbResultsService.getAllUserScores();
                broadcastUpdate("USER_SCORES", {
                    success: true,
                    message: "got user scores",
                    data: userScores,
                });
            })
                .catch(reject);
        });
    }
    static async createReview(rawResults) {
        return new Promise((resolve, reject) => {
            let IQ = 0, jumlahBenar = 0, scale = 0, description = "", testDate = new Date().toJSON().slice(0, 10);
            let answerData = rawResults.results;
            if (typeof answerData === "string") {
                try {
                    answerData = JSON.parse(answerData);
                }
                catch (error) {
                    reject(new Error("failed to parse answer Data"));
                    return;
                }
            }
            const query = `insert into reviews (resultId, testDate, jumlahBenar, description, IQscore, scale) values (?, ?, ?, ?, ?, ?);`;
            const scores = {
                1: 0,
                2: 0,
                3: 0,
                4: 0,
                5: 0,
                6: 0,
                7: 0,
                8: 0,
                9: 0,
                10: 0,
                11: 0,
                12: 0,
                13: 0,
                14: 0,
            };
            Promise.all(answerData.map(async (answer) => {
                if (answer.questionChoiceId) {
                    const question = await dbSurveyService.getQuestionByQuestionChoiceId(answer.questionChoiceId);
                    const questionSection = question.sectionId;
                    const noSoal = await dbSurveyService.getNosoalByChoiceQuestionId(answer.questionChoiceId);
                    const questionChoice = await dbSurveyService.getQuestionChoiceById(answer.questionChoiceId);
                    const answerStat = questionChoice.status;
                    console.log("---- Checking new question ----");
                    console.log(`this question is in section : ${questionSection}`);
                    console.log(`correct is 1, false is 0 : ${answerStat} for question number ${noSoal}`);
                    console.log(`Hsdadann ${scores[noSoal]}`);
                    if (scores[noSoal] === undefined) {
                        throw new Error(`scores[noSoal] is undeifned`);
                    }
                    if (noSoal !== undefined &&
                        scores.hasOwnProperty(noSoal) &&
                        questionSection === 4) {
                        if (answerStat == 1) {
                            console.info("add 0.5 to the local one !!!!!");
                            scores[noSoal] += 0.5;
                        }
                        if (scores[noSoal] === 1) {
                            jumlahBenar++;
                            console.log(`you guessed both of the right holy shit!!!`);
                            scores[noSoal] = 0;
                        }
                    }
                    else if (questionSection !== 4 && answerStat == 1) {
                        jumlahBenar++;
                    }
                    console.log(`total score right now is ${jumlahBenar}`);
                }
            }))
                .then(() => {
                if (jumlahBenar >= 32) {
                    scale = 7;
                    description = "Jauh diatas rata-rata";
                }
                else if (jumlahBenar >= 29) {
                    scale = 6;
                    description = "Diatas rata-rata";
                }
                else if (jumlahBenar >= 26) {
                    scale = 5;
                    description = "Rata-rata atas";
                }
                else if (jumlahBenar >= 19) {
                    scale = 4;
                    description = "Rata-rata";
                }
                else if (jumlahBenar >= 16) {
                    scale = 3;
                    description = "Rata-rata bawah";
                }
                else if (jumlahBenar >= 12) {
                    scale = 2;
                    description = "Dibawah rata-rata";
                }
                else {
                    scale = 1;
                    description = "Jauh dibawah rata-rata";
                }
                switch (jumlahBenar) {
                    case 50:
                        IQ = 183;
                        break;
                    case 49:
                        IQ = 183;
                        break;
                    case 48:
                        IQ = 179;
                        break;
                    case 47:
                        IQ = 176;
                        break;
                    case 46:
                        IQ = 173;
                        break;
                    case 45:
                        IQ = 169;
                        break;
                    case 44:
                        IQ = 167;
                        break;
                    case 43:
                        IQ = 165;
                        break;
                    case 42:
                        IQ = 161;
                        break;
                    case 41:
                        IQ = 157;
                        break;
                    case 40:
                        IQ = 155;
                        break;
                    case 39:
                        IQ = 152;
                        break;
                    case 38:
                        IQ = 149;
                        break;
                    case 37:
                        IQ = 145;
                        break;
                    case 36:
                        IQ = 142;
                        break;
                    case 35:
                        IQ = 140;
                        break;
                    case 34:
                        IQ = 137;
                        break;
                    case 33:
                        IQ = 133;
                        break;
                    case 32:
                        IQ = 131;
                        break;
                    case 31:
                        IQ = 128;
                        break;
                    case 30:
                        IQ = 124;
                        break;
                    case 29:
                        IQ = 121;
                        break;
                    case 28:
                        IQ = 119;
                        break;
                    case 27:
                        IQ = 116;
                        break;
                    case 26:
                        IQ = 113;
                        break;
                    case 25:
                        IQ = 109;
                        break;
                    case 24:
                        IQ = 106;
                        break;
                    case 23:
                        IQ = 103;
                        break;
                    case 22:
                        IQ = 100;
                        break;
                    case 21:
                        IQ = 96;
                        break;
                    case 20:
                        IQ = 94;
                        break;
                    case 19:
                        IQ = 91;
                        break;
                    case 18:
                        IQ = 88;
                        break;
                    case 17:
                        IQ = 85;
                        break;
                    case 16:
                        IQ = 81;
                        break;
                    case 15:
                        IQ = 78;
                        break;
                    case 14:
                        IQ = 75;
                        break;
                    case 13:
                        IQ = 72;
                        break;
                    case 12:
                        IQ = 70;
                        break;
                    case 11:
                        IQ = 67;
                        break;
                    case 10:
                        IQ = 63;
                        break;
                    case 9:
                        IQ = 60;
                        break;
                    case 8:
                        IQ = 57;
                        break;
                    case 7:
                        IQ = 55;
                        break;
                    case 6:
                        IQ = 52;
                        break;
                    case 5:
                        IQ = 48;
                        break;
                    case 4:
                        IQ = 47;
                        break;
                    case 3:
                        IQ = 45;
                        break;
                    case 2:
                        IQ = 43;
                        break;
                    case 1:
                        IQ = 40;
                        break;
                    default:
                        IQ = 0;
                        break;
                }
                db.query(query, [rawResults.id, testDate, jumlahBenar, description, IQ, scale], (err, results) => {
                    if (err) {
                        reject(err);
                    }
                    else {
                        resolve(results);
                    }
                });
            })
                .then(async () => {
                const ciftCount = await dbMiscService.getFinishedCIFTCount();
                broadcastUpdate("CIFT_COUNT", {
                    success: true,
                    message: "fetched cift count",
                    data: ciftCount,
                });
            })
                .catch(reject);
        });
    }
}
