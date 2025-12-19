import { useContext, useEffect } from "react";

import { FilterBar } from "@/components/filterBar/filterBar.jsx";
import { Skeleton } from "@/components/ui/skeleton";
import { Task } from "@/components/task/task.jsx";
import { TaskSidebar } from "@/components/taskSidebar/taskSidebar.jsx";
import { TasksContext } from "@/context/tasks.context.jsx";
import { TasksCounter } from "@/components/tasksCounter/tasksCounter.jsx";
import { useFetchTasks } from "@/hooks/useFetchTasks.hook.js";
import { useSearchParams } from "react-router";

function DisplaySkeleton() {
  return (
    <div className="flex items-center space-x-4 mb-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[500px]" />
        <Skeleton className="h-4 w-[400px]" />
      </div>
    </div>
  );
}

function todaysDate() {
  const today = new Date();

  const options = {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  };

  const formattedDate = today.toLocaleDateString("en-GB", options);
  return formattedDate;
}

export default function Tasks() {
  const [searchParams] = useSearchParams();
  let queryLimit = searchParams.get("limit") ?? 5;
  let queryPage = searchParams.get("page") ?? 1;

  const { tasks, setTasks } = useContext(TasksContext);

  const { data } = useFetchTasks({
    limit: queryLimit,
    skip: (queryPage - 1) * queryLimit,
  });

  useEffect(() => {
    if (data) {
      const localTasks = JSON.parse(localStorage.getItem('localTasks') || '[]');
      const total = data.total + localTasks.length;
      const totalPages = Math.ceil(total / queryLimit);
      const currentPage = Math.floor((queryPage - 1) * queryLimit / queryLimit) + 1; // simplify

      // Map dummyjson todos to expected structure
      const mappedTasks = {
        data: data.todos.map(todo => ({
          _id: todo.id,
          title: todo.todo,
          priority: 'medium', // default
          status: todo.completed ? 'completed' : 'todo',
          description: '',
          dueDate: new Date().toISOString(), // default
        })),
        pagination: {
          links: {
            previous: currentPage > 1 ? `/tasks?limit=${queryLimit}&page=${currentPage - 1}&order=asc` : null,
            next: currentPage < totalPages ? `/tasks?limit=${queryLimit}&page=${currentPage + 1}&order=asc` : null,
            currentPage: `/tasks?limit=${queryLimit}&page=${currentPage}&order=asc`,
          },
          meta: {
            totalPages,
            currentPage: parseInt(queryPage),
            itemsPerPage: parseInt(queryLimit),
            todoTasks: data.todos.filter(t => !t.completed).length + localTasks.filter(t => t.status === 'todo').length,
            inProgressTasks: localTasks.filter(t => t.status === 'inProgress').length, // only local can have in progress
            completedTasks: data.todos.filter(t => t.completed).length + localTasks.filter(t => t.status === 'completed').length,
          }
        }
      };
      setTasks(mappedTasks);
    }
  }, [data, queryLimit, queryPage, setTasks]);

  console.log(tasks);

  return (
    <section className="flex flex-col lg:flex-row w-full p-4 gap-8">
      <section className="flex lg:basis-2/3 justify-center">
        <div className="flex flex-col w-full max-w-4xl p-4 items-center">
          <h1 className="text-white font-bold text-xl lg:text-2xl mb-8 w-full">
            Tasks as on: {todaysDate()}
          </h1>
          <div className="w-full flex flex-col">
            <div className="flex flex-col sm:flex-row justify-between mb-8 gap-4">
              <TasksCounter
                count={tasks ? tasks.pagination.meta.todoTasks : 0}
                type="todo"
              />
              <TasksCounter
                count={tasks ? tasks.pagination.meta.inProgressTasks : 0}
                type="inProgress"
              />
              <TasksCounter
                count={tasks ? tasks.pagination.meta.completedTasks : 0}
                type="completed"
              />
            </div>
            <FilterBar />

            {!data &&
              [...Array(queryLimit)].map((_entry, index) => (
                <DisplaySkeleton key={`${index}skel`} />
              ))}

            {tasks &&
              tasks.data.map((task) => (
                <Task
                  key={task._id}
                  title={task.title}
                  priority={task.priority}
                  status={task.status}
                  description={task.description}
                  dueDate={new Date(task.dueDate)}
                  id={task._id}
                />
              ))}
          </div>
        </div>
      </section>
      <section className="hidden lg:flex lg:basis-1/3">
        <TaskSidebar />
      </section>
    </section>
  );
}
