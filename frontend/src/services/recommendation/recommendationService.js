import recommendationApi from "../../api/recommendationApi";

const recommendationService = {
  getPersonalized: (params) => recommendationApi.getPersonalized(params),
  getAlternatives: (medicineId) => recommendationApi.getAlternatives(medicineId),
};

export default recommendationService;
