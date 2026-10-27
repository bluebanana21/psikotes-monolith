import { dbResultsService } from "../services/database/db.results.service";
export class CIFTController {
    static async getCIFTResults(req, res) {
        try {
            const { reviewId } = req.params;
            if (!reviewId) {
                try {
                    const CIFTReviews = await dbResultsService.getAllCIFTResults();
                    return res.status(200).json({
                        success: true,
                        message: `successfully fetched data`,
                        data: CIFTReviews,
                    });
                }
                catch (error) {
                    return res.status(404).json({
                        success: false,
                        message: `no review`,
                    });
                }
            }
            else {
                try {
                    const id = Number(reviewId);
                    if (isNaN(id)) {
                        return res.status(400).json({
                            success: false,
                            message: `failed to get results`,
                        });
                    }
                    const CIFTReviews = await dbResultsService.getCIFTById(id);
                    return res.status(200).json({
                        success: true,
                        message: `successfully fetched data`,
                        data: CIFTReviews,
                    });
                }
                catch (error) {
                    return res.status(400).json({
                        success: false,
                        message: `bad request ${error}`,
                    });
                }
            }
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `internal server ${error}`,
            });
        }
    }
    static async getByUserId(req, res) {
        try {
            const { userId } = req.params;
            if (isNaN(userId)) {
                return res.status(400).json({
                    success: false,
                    message: `bad request`,
                });
            }
            const CIFTReviews = await dbResultsService.getCIFTByUserId(userId);
            return res.status(200).json({
                success: true,
                message: "successfully fetched data",
                data: CIFTReviews,
            });
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                message: `review belonging to user not found`,
            });
        }
    }
}
