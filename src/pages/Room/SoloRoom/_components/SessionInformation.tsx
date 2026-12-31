

export default function SessionInformation() {
  return (
    <div className="space-y-4">
        <h1 className="text-xl font-semibold ">Session Information</h1>
        <div className="bg-[#F4F5F7] dark:bg-input rounded-md p-5">
            <p className="text-base font-normal text-muted-foreground mb-2">Room Name</p>
            <p className="text-xl font-medium mb-4">The Learning Loft</p>
            <p className="text-base font-normal text-muted-foreground mb-2">Room Topic</p>
            <p className="text-xl font-medium">Astronomy</p>
        </div>
        <div className="bg-[#F4F5F7] dark:bg-input rounded-md p-5">
            <p className="text-xl font-medium mb-2 text-muted-foreground">Room Privacy</p>
            <p className="text-[10px] font-semibold px-5 py-1.5 bg-[#FFFAEE] border border-[#FFEECB] w-fit rounded-full text-[#E29800]">Private</p>
            <p className="text-[10px] font-semibold px-5 py-1.5 border w-fit rounded-full mt-2">Solo Sprint</p>
        </div>
    </div>
  )
}
