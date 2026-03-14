import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import JobCard from "./JobCard";

const columns = ["Saved","Applied","Interview","Offer","Rejected"];

export default function KanbanBoard({ jobs, setJobs }) {

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const updated = [...jobs];
    const job = updated[result.source.index];

    job.status = result.destination.droppableId;
    setJobs(updated);
    localStorage.setItem("jobs", JSON.stringify(updated));
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: "flex", gap: "20px" }}>
        {columns.map((col) => (
          <Droppable droppableId={col} key={col}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{
                  width: "200px",
                  minHeight: "300px",
                  background: "#f3f3f3",
                  padding: "10px"
                }}
              >
                <h3>{col}</h3>

                {jobs
                  .filter((job) => job.status === col)
                  .map((job, index) => (
                    <Draggable
                      draggableId={job.id}
                      index={index}
                      key={job.id}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <JobCard job={job} />
                        </div>
                      )}
                    </Draggable>
                  ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}