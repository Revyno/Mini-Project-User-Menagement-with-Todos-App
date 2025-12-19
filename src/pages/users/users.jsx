import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useFetchUsers } from "@/hooks/useFetchUsers.hook.js";

function DisplaySkeleton() {
  return (
    <Card className="w-full mb-4">
      <CardHeader className="flex flex-row items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
        </div>
      </CardHeader>
    </Card>
  );
}

export default function Users() {
  const [searchParams, setSearchParams] = useSearchParams();
  let queryLimit = searchParams.get("limit") ?? 10;
  let queryPage = searchParams.get("page") ?? 1;

  const { data } = useFetchUsers({
    limit: queryLimit,
    skip: (queryPage - 1) * queryLimit,
  });

  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (data) {
      setUsers(data.users);
    }
  }, [data]);

  const totalPages = data ? Math.ceil(data.total / queryLimit) : 1;
  const currentPage = parseInt(queryPage);

  const handlePageChange = (page) => {
    setSearchParams({ limit: queryLimit, page: page.toString() });
  };

  return (
    <section className="flex flex-col w-full p-4 gap-8">
      <div className="flex flex-col w-full max-w-4xl mx-auto">
        <h1 className="text-white font-bold text-xl lg:text-2xl mb-8">
          Users Directory
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {!data &&
            [...Array(parseInt(queryLimit))].map((_, index) => (
              <DisplaySkeleton key={`skeleton-${index}`} />
            ))}

          {users.map((user) => (
            <Card key={user.id} className="w-full">
              <CardHeader className="flex flex-row items-center space-x-4">
                <Avatar>
                  <AvatarImage src={user.image} alt={user.firstName} />
                  <AvatarFallback>
                    {user.firstName[0]}{user.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">
                    {user.firstName} {user.lastName}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Phone:</span> {user.phone}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Company:</span> {user.company.name}
                  </p>
                  <Button asChild className="w-full mt-4">
                    <Link to={`/user/${user.id}`}>View Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {data && totalPages > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            <Button
              variant="outline"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              Previous
            </Button>
            {[...Array(totalPages)].map((_, index) => (
              <Button
                key={index + 1}
                variant={currentPage === index + 1 ? "default" : "outline"}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
