import { useParams, Link } from "react-router";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetchUser } from "@/hooks/useFetchUser.hook.js";

function DisplaySkeleton() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="flex flex-col items-center space-y-4">
        <Skeleton className="h-24 w-24 rounded-full" />
        <div className="space-y-2 text-center">
          <Skeleton className="h-6 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
    </Card>
  );
}

export default function User() {
  const { id } = useParams();
  const { data: user, isLoading } = useFetchUser(id);

  if (isLoading) {
    return (
      <section className="flex flex-col w-full p-4 gap-8">
        <div className="flex flex-col w-full max-w-2xl mx-auto">
          <DisplaySkeleton />
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="flex flex-col w-full p-4 gap-8">
        <div className="flex flex-col w-full max-w-2xl mx-auto text-center">
          <h1 className="text-white font-bold text-xl lg:text-2xl mb-8">
            User Not Found
          </h1>
          <Button asChild>
            <Link to="/users">Back to Users</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col w-full p-4 gap-8">
      <div className="flex flex-col w-full max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-white font-bold text-xl lg:text-2xl">
            User Details
          </h1>
          <Button asChild variant="outline">
            <Link to="/users">Back to Users</Link>
          </Button>
        </div>

        <Card>
          <CardHeader className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.image} alt={user.firstName} />
              <AvatarFallback className="text-lg">
                {user.firstName[0]}{user.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="text-center">
              <CardTitle className="text-2xl">
                {user.firstName} {user.lastName}
              </CardTitle>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2">Personal Information</h3>
                <div className="space-y-2">
                  <p><span className="font-medium">Phone:</span> {user.phone}</p>
                  <p><span className="font-medium">Username:</span> {user.username}</p>
                  <p><span className="font-medium">Gender:</span> {user.gender}</p>
                  <p><span className="font-medium">Age:</span> {user.age}</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Address</h3>
                <div className="space-y-2">
                  <p>{user.address.address}, {user.address.city}</p>
                  <p>{user.address.state}, {user.address.postalCode}</p>
                  <p>{user.address.country}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Company</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> {user.company.name}</p>
                <p><span className="font-medium">Title:</span> {user.company.title}</p>
                <p><span className="font-medium">Department:</span> {user.company.department}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Bank Details</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Card Number:</span> **** **** **** {user.bank.cardNumber.slice(-4)}</p>
                <p><span className="font-medium">Card Type:</span> {user.bank.cardType}</p>
                <p><span className="font-medium">Currency:</span> {user.bank.currency}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
