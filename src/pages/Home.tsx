import { useEffect, useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonFab,
  IonFabButton,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonNote,
} from '@ionic/react';
import { add, checkmarkCircle, timeOutline, trash } from 'ionicons/icons';
import { useHistory, useLocation } from 'react-router-dom';
import type { Task } from '../types/Task';
import { getTasks, toggleTaskStatus, deleteTask } from '../utils/storage';
import './Home.css';

const Home: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const history = useHistory();
  const location = useLocation();

  // Load tasks on component mount AND when returning from add screen
  useEffect(() => {
    loadTasks();
  }, [location]);

  const loadTasks = async () => {
    const loadedTasks = await getTasks();
    setTasks(loadedTasks);
  };

  const handleToggleStatus = async (taskId: string) => {
    const updatedTasks = await toggleTaskStatus(taskId);
    setTasks(updatedTasks);
  };

  const handleDeleteTask = async (taskId: string) => {
    const updatedTasks = await deleteTask(taskId);
    setTasks(updatedTasks);
  };

  const handleAddTask = () => {
    history.push('/add');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>My Tasks</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">My Tasks</IonTitle>
          </IonToolbar>
        </IonHeader>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Tap + to add one!</p>
          </div>
        ) : (
          <IonList>
            {tasks.map((task) => (
              <IonItemSliding key={task.id}>
                <IonItem>
                  <IonIcon
                    slot="start"
                    icon={task.status === 'done' ? checkmarkCircle : timeOutline}
                    color={task.status === 'done' ? 'success' : 'warning'}
                    size="large"
                    onClick={() => handleToggleStatus(task.id)}
                    style={{ cursor: 'pointer' }}
                  />
                  <IonLabel>
                    <h2 style={{ 
                      textDecoration: task.status === 'done' ? 'line-through' : 'none',
                      color: task.status === 'done' ? '#888' : '#000'
                    }}>
                      {task.title}
                    </h2>
                    {task.details && (
                      <IonNote color="medium">
                        <p style={{ margin: '0.25rem 0', fontSize: '0.875rem' }}>
                          {task.details}
                        </p>
                      </IonNote>
                    )}
                    <p style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                      {task.status === 'done' ? 'Completed' : 'Pending'}
                    </p>
                  </IonLabel>
                  <IonIcon
                    slot="end"
                    icon={trash}
                    color="danger"
                    onClick={() => handleDeleteTask(task.id)}
                    style={{ cursor: 'pointer', fontSize: '1.5rem' }}
                  />
                </IonItem>
                <IonItemOptions side="end">
                  <IonItemOption color="danger" onClick={() => handleDeleteTask(task.id)}>
                    <IonIcon slot="icon-only" icon={trash} />
                  </IonItemOption>
                </IonItemOptions>
              </IonItemSliding>
            ))}
          </IonList>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={handleAddTask}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Home;
