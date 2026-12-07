import { authReducer, initialAuthState } from "./authSlice";
import { chatbotReducer, initialChatbotState } from "./chatbotSlice";
import { inventoryReducer, initialInventoryState } from "./inventorySlice";
import { medicineReducer, initialMedicineState } from "./medicineSlice";
import { notificationReducer, initialNotificationState } from "./notificationSlice";
import { recommendationReducer, initialRecommendationState } from "./recommendationSlice";

export const rootInitialState = {
  auth: initialAuthState,
  chatbot: initialChatbotState,
  inventory: initialInventoryState,
  medicine: initialMedicineState,
  notifications: initialNotificationState,
  recommendations: initialRecommendationState,
};

export const reducers = {
  auth: authReducer,
  chatbot: chatbotReducer,
  inventory: inventoryReducer,
  medicine: medicineReducer,
  notifications: notificationReducer,
  recommendations: recommendationReducer,
};

export default { rootInitialState, reducers };
