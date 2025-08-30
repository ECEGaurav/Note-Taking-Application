
import mongoose, { Document, Schema } from 'mongoose';

export interface INote extends Document {
  userId: string;
  title: string;
  content?: string;
}

const NoteSchema = new Schema<INote>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String }
}, { timestamps: true });

export default mongoose.model<INote>('Note', NoteSchema);
