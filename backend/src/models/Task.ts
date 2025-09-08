import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  user: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [200, 'Task title cannot be more than 200 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed'],
    default: 'pending'
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better query performance
TaskSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model<ITask>('Task', TaskSchema);
