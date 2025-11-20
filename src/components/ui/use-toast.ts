import { toast } from "sonner";

export { toast };

// Re-export as useToast for compatibility
export const useToast = () => ({
  toast,
});
