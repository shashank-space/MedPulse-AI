import translationApi from "../../api/translationApi";

const translationService = {
  translate: (text, targetLang) => translationApi.translate(text, targetLang),
};

export default translationService;
