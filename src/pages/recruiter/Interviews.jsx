import React from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { Calendar, Clock, Video } from 'lucide-react';

export default function Interviews() {
  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Interviews</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Manage your upcoming candidate interviews.</p>
          </div>
          <button className="btn-primary py-2 px-4 rounded-xl text-sm flex items-center gap-2">
            <Calendar size={16} /> Schedule Interview
          </button>
        </div>

        <section className="card-soft rounded-3xl p-16 bg-surface/40 border border-border/50 flex flex-col items-center justify-center text-center">
          <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
            <Video size={32} />
          </div>
          <h3 className="text-xl font-semibold text-foreground/90 mb-2">No Upcoming Interviews</h3>
          <p className="text-foreground/60 max-w-md">
            When you schedule interviews with candidates, they will appear here along with meeting links and details.
          </p>
        </section>

        <div className="grid md:grid-cols-3 gap-6">
           <div className="card-soft rounded-2xl p-6 bg-surface/50 border border-border/50 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                 <Clock size={20} />
              </div>
              <div>
                 <p className="text-sm text-foreground/60">Today's Interviews</p>
                 <p className="text-2xl font-bold">0</p>
              </div>
           </div>
           <div className="card-soft rounded-2xl p-6 bg-surface/50 border border-border/50 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                 <Calendar size={20} />
              </div>
              <div>
                 <p className="text-sm text-foreground/60">This Week</p>
                 <p className="text-2xl font-bold">0</p>
              </div>
           </div>
           <div className="card-soft rounded-2xl p-6 bg-surface/50 border border-border/50 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
                 <Video size={20} />
              </div>
              <div>
                 <p className="text-sm text-foreground/60">Pending Feedback</p>
                 <p className="text-2xl font-bold">0</p>
              </div>
           </div>
        </div>
      </div>
    </RecruiterLayout>
  );
}
