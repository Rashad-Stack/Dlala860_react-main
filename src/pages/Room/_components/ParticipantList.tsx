import { Tabs, TabsContent } from "@/components/ui/tabs";
import { CallingState, useCallStateHooks } from "@stream-io/video-react-sdk";
import { useSearchParams } from "react-router";
import ActivityTab from "./ActivityTab";
import GoalTab from "./GoalTab";
import ParticipantCard from "./ParticipantCard";
import TaskTab from "./TaskTab";

export default function ParticipantList() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("activityTab");

  const { useCallCallingState, useRemoteParticipants, useLocalParticipant } =
    useCallStateHooks();
  const callingState = useCallCallingState();
  const remoteParticipants = useRemoteParticipants();
  console.log("remoteParticipants", remoteParticipants);
  const localParticipant = useLocalParticipant();
  console.log("localParticipant", localParticipant);

  if (callingState === CallingState.JOINING) {
    return <div>Joining call...</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {/* me */}
      <ParticipantCard participant={localParticipant} />
      {/* others */}
      {remoteParticipants.length + 1 > 0 &&
        remoteParticipants.map((participant, inx) => (
          <ParticipantCard
            key={participant.userId}
            participant={participant}
            inx={inx}
          />
        ))}

      {tab && (
        <Tabs
          value={tab}
          className="bg-card col-start-4 row-span-6 row-start-1 rounded-md px-6 py-4"
        >
          <TabsContent value="goals">
            <GoalTab />
          </TabsContent>
          <TabsContent value="tasks">
            <TaskTab />
          </TabsContent>
          <TabsContent value="activity">
            <ActivityTab />
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
