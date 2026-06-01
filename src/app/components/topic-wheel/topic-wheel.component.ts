import { Component, signal, computed, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-topic-wheel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './topic-wheel.component.html',
  styleUrl: './topic-wheel.component.css',
})
export class TopicWheelComponent {
  @ViewChild('wheelCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  topics = signal<string[]>([
    // Creational
    'Abstract Factory',
    'Builder',
    'Factory Method',
    'Prototype',
    'Singleton',
    // Structural
    'Adapter',
    'Bridge',
    'Composite',
    'Decorator',
    'Facade',
    'Flyweight',
    'Proxy',
    // Behavioral
    'Chain of Resp.',
    'Command',
    'Interpreter',
    'Iterator',
    'Mediator',
    'Memento',
    'Observer',
    'State',
    'Strategy',
    'Template Method',
    'Visitor',
  ]);

  newTopic = signal('');
  spinning = signal(false);
  selectedTopic = signal<string | null>(null);
  selectedParticipant = signal<string | null>(null);
  pickedTopics = signal<{ topic: string; participant: string }[]>([]);
  currentRotation = 0;

  participants = signal<string[]>([]);
  newParticipant = signal('');
  removeParticipantAfterPick = signal(true);

  colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
    '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F0B27A', '#82E0AA',
  ];

  addParticipant() {
    const name = this.newParticipant().trim();
    if (name && !this.participants().includes(name)) {
      this.participants.update(p => [...p, name]);
      this.newParticipant.set('');
    }
  }

  removeParticipant(index: number) {
    this.participants.update(p => p.filter((_, i) => i !== index));
  }

  ngAfterViewInit() {
    this.drawWheel();
  }

  addTopic() {
    const topic = this.newTopic().trim();
    if (topic && !this.topics().includes(topic)) {
      this.topics.update(t => [...t, topic]);
      this.newTopic.set('');
      this.drawWheel();
    }
  }

  removeTopic(index: number) {
    this.topics.update(t => t.filter((_, i) => i !== index));
    this.drawWheel();
  }

  drawWheel(rotation = this.currentRotation) {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;
    const topics = this.topics();
    const sliceAngle = (2 * Math.PI) / topics.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (topics.length === 0) {
      ctx.fillStyle = '#ccc';
      ctx.font = '18px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Add topics to spin!', centerX, centerY);
      return;
    }

    topics.forEach((topic, i) => {
      const startAngle = rotation + i * sliceAngle;
      const endAngle = startAngle + sliceAngle;

      // Draw slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = this.colors[i % this.colors.length];
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.fillStyle = '#333';
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(topic.length > 12 ? topic.slice(0, 12) + '…' : topic, radius * 0.6, 0);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Pointer (top)
    ctx.beginPath();
    ctx.moveTo(centerX - 15, 5);
    ctx.lineTo(centerX + 15, 5);
    ctx.lineTo(centerX, 30);
    ctx.closePath();
    ctx.fillStyle = '#e74c3c';
    ctx.fill();
  }

  spin() {
    if (this.spinning() || this.topics().length < 2) return;
    this.spinning.set(true);
    this.selectedTopic.set(null);

    const totalRotation = Math.PI * 2 * (5 + Math.random() * 5); // 5-10 full spins
    const startRotation = this.currentRotation;
    const targetRotation = startRotation + totalRotation;
    const duration = 4000;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      this.currentRotation = startRotation + totalRotation * eased;
      this.drawWheel(this.currentRotation);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        this.spinning.set(false);
        // Determine which slice is under the pointer (top of wheel = -PI/2)
        const topics = this.topics();
        const sliceAngle = (2 * Math.PI) / topics.length;
        const pointerAngle = -Math.PI / 2; // top of canvas
        // Normalize: find what angle on the wheel is at the pointer
        const effectiveAngle = ((pointerAngle - this.currentRotation) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const index = Math.floor(effectiveAngle / sliceAngle) % topics.length;
        const selected = topics[index];
        this.selectedTopic.set(selected);
        // Pick a random participant
        const participants = this.participants();
        let participant = 'No participants';
        if (participants.length > 0) {
          const pIndex = Math.floor(Math.random() * participants.length);
          participant = participants[pIndex];
          if (this.removeParticipantAfterPick()) {
            this.participants.update(p => p.filter((_, i) => i !== pIndex));
          }
        }
        this.selectedParticipant.set(participant);
        // Move selected topic from wheel to picked list
        this.pickedTopics.update(p => [...p, { topic: selected, participant }]);
        this.topics.update(t => t.filter((_, i) => i !== index));
        this.currentRotation = 0;
        setTimeout(() => this.drawWheel(), 1500);
      }
    };

    requestAnimationFrame(animate);
  }
}
