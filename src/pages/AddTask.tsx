import { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonInput,
  IonTextarea,
  IonButton,
  IonButtons,
  IonBackButton,
  IonItem,
  IonLabel,
  IonNote,
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { addTask } from '../utils/storage';
import './AddTask.css';

const AddTask: React.FC = () => {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();

  const handleSave = async () => {
    // Validate input
    if (!title.trim()) {
      setError('Task title cannot be empty');
      return;
    }

    // Add task and navigate back
    await addTask(title.trim(), details.trim());
    history.push('/');
  };

  const handleCancel = () => {
    history.push('/');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/" />
          </IonButtons>
          <IonTitle>Add Task</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div className="add-task-container">
          <IonItem>
            <IonLabel position="stacked">Task Title *</IonLabel>
            <IonInput
              value={title}
              placeholder="Enter task name..."
              onIonInput={(e) => {
                setTitle(e.detail.value!);
                setError(''); // Clear error when user types
              }}
              clearInput
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Details (Optional)</IonLabel>
            <IonTextarea
              value={details}
              placeholder="Add notes or description..."
              rows={4}
              onIonInput={(e) => setDetails(e.detail.value!)}
            />
          </IonItem>
          
          {error && (
            <IonNote color="danger" className="error-note">
              {error}
            </IonNote>
          )}

          <div className="button-group">
            <IonButton expand="block" color="primary" onClick={handleSave}>
              Save
            </IonButton>
            <IonButton expand="block" color="light" onClick={handleCancel}>
              Cancel
            </IonButton>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default AddTask;
