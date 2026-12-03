import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  selectedColor = signal('#3498db');

  // Message shown under the button after a copy ("" when hidden)
  copyMessage = signal('');

  private messageTimer?: ReturnType<typeof setTimeout>;

  // Change selected color
  onColorChange(newColor: string) {
    this.selectedColor.set(newColor);
    this.copyMessage.set('');
  }

  async copyColor() {
    try {
      await navigator.clipboard.writeText(this.selectedColor());
      this.showMessage(`Copied ${this.selectedColor()}`);
    } catch (error) {
      console.error('Failed to copy color:', error);
      this.showMessage('Could not copy. Please copy the code by hand.');
    }
  }

  // Show a short message, then hide it after 2 seconds
  private showMessage(text: string) {
    this.copyMessage.set(text);
    clearTimeout(this.messageTimer);
    this.messageTimer = setTimeout(() => this.copyMessage.set(''), 2000);
  }
}
