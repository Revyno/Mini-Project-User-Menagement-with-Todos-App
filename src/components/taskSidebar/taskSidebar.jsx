import { Card } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import Cookies from "js-cookie";
import { Link } from "react-router";
import { CreateTaskForm } from "../createTaskForm/createTaskForm.jsx";
import { Logout } from "../logout/logout.jsx";
import { UserProfile } from "../userProfile/userProfile.jsx";

export function TaskSidebar() {
  const user = JSON.parse(Cookies.get("user"));
  return (
    <Card className="flex flex-col h-full w-full p-6 justify-between">
      <div>
        <UserProfile firstName={user ? user.firstName : ""} />
        <div className="mt-6 space-y-2">
          <Button asChild variant="outline" className="w-full">
            <Link to="/users">Users</Link>
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link to="/tasks">Tasks</Link>
          </Button>
        </div>
      </div>
      <CreateTaskForm />
      <Logout />
    </Card>
  );
}
