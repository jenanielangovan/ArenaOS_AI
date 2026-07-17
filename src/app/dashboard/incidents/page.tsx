"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Plus, Clock, MapPin, User, Check, Send } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/ai-components";
import { incidents } from "@/lib/mock-data";
import { getTimeAgo } from "@/lib/utils";

const incidentTypes = ["Medical Emergency", "Broken Chair", "Spill", "Violence", "Lost Child", "Security Issue"];

export default function IncidentsPage() {
  const [showForm, setShowForm] = useState(false);
  const [allIncidents, setAllIncidents] = useState(incidents);
  const [newType, setNewType] = useState("");
  const [newLocation, setNewLocation] = useState("Section A, Row 10");
  const [newDescription, setNewDescription] = useState("");

  const handleReport = () => {
    if (!newType) return;
    const newIncident = {
      id: `INC-${allIncidents.length + 1}`.padStart(7, "0"),
      type: newType,
      location: newLocation,
      status: "Pending",
      priority: newType === "Medical Emergency" || newType === "Violence" ? "Critical" : newType === "Lost Child" ? "High" : "Medium",
      reportedAt: new Date(),
      assignedTo: "AI Auto-Assign",
      description: newDescription || `New ${newType} reported via command center`,
    };
    setAllIncidents([newIncident, ...allIncidents]);
    setShowForm(false);
    setNewType("");
    setNewDescription("");
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    setAllIncidents((prev) =>
      prev.map((inc) =>
        inc.id === id ? { ...inc, status: newStatus, assignedTo: newStatus === "In Progress" ? "Dispatcher Assigned" : inc.assignedTo } : inc
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <PageHeader title="AI Incident Detection" description="Report, track, and resolve incidents with AI prioritization" icon={AlertTriangle} />
        <Button variant="glow" onClick={() => setShowForm(!showForm)}><Plus className="w-4 h-4" /> Report Incident</Button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="border-white/8 bg-white/3">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white">Report New Incident</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {incidentTypes.map((type) => (
                  <button key={type} onClick={() => setNewType(type)}
                    className={`p-3 rounded-xl border text-sm transition-all cursor-pointer ${
                      newType === type ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400" : "border-white/8 text-white/50 hover:bg-white/5"
                    }`}
                  >{type}</button>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 block mb-1">Location</label>
                  <input
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/50 block mb-1">Description</label>
                  <input
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Provide additional details..."
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-cyan-400/50"
                  />
                </div>
              </div>
              <Button onClick={handleReport} disabled={!newType}>Submit Report</Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid gap-4">
        {allIncidents.map((incident, i) => (
          <motion.div key={incident.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="hover:border-white/12 transition-colors border-white/8 bg-white/3">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      incident.priority === "Critical" ? "bg-red-500/10 text-red-400" :
                      incident.priority === "High" ? "bg-amber-500/10 text-amber-400" :
                      incident.priority === "Medium" ? "bg-blue-500/10 text-blue-400" : "bg-white/5 text-white/40"
                    }`}>
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-white">{incident.type}</h3>
                        <Badge variant={incident.priority === "Critical" ? "destructive" : incident.priority === "High" ? "warning" : "secondary"}>
                          {incident.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-white/40 mb-2">{incident.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-white/30">
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{incident.location}</span>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{incident.assignedTo}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{getTimeAgo(incident.reportedAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                    <Badge variant={
                      incident.status === "Resolved" ? "success" :
                      incident.status === "In Progress" ? "warning" :
                      incident.status === "Active" ? "destructive" : "secondary"
                    }>
                      {incident.status}
                    </Badge>

                    {incident.status !== "Resolved" && (
                      <div className="flex gap-2">
                        {incident.status === "Pending" && (
                          <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => handleStatusChange(incident.id, "In Progress")}>
                            <Send className="w-3 h-3" /> Dispatch
                          </Button>
                        )}
                        {incident.status === "In Progress" && (
                          <Button size="sm" variant="glow" className="h-8 gap-1" onClick={() => handleStatusChange(incident.id, "Resolved")}>
                            <Check className="w-3 h-3" /> Resolve
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
