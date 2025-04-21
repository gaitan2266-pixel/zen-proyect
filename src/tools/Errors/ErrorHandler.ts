/* class ErrorHandler {
  private error: Error;
  private timestamp: string;

  constructor(message: string) {
    this.error = new Error(message);
    this.timestamp = new Date().toISOString();
  }

  public getErrorDetails(): {
    message: string;
    stack?: string;
    timestamp: string;
  } {
    return {
      message: this.error.message,
      stack: this.error.stack,
      timestamp: this.timestamp,
    };
  }

  public logError(): void {
    console.error("[ERROR]", this.timestamp, this.error.message);
    if (this.error.stack) {
      console.error(this.error.stack);
    }
  }
}

export default ErrorHandler;

// Uso en un componente Vue 3
import { defineComponent } from "vue";
//import ErrorHandler from "@/utils/ErrorHandler";
 */
