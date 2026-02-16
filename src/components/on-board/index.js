"use client";
import CommonForm from "@/app/common-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { candidateOnboardFormControls, initialCandidateFormData, initialRecruiterFormData, RecruiterOnboardFormControls } from "@/utils";
import { useState } from "react";
export default function OnBoard() {
    const [currentTab , setCurrentTab] = useState('candidate');

    function handleTabChange(value){
        setCurrentTab(value);
    }
    const [recruiterFormData,setRecruiterFormData] = useState(initialRecruiterFormData);
    const [candidateFormData,setCandidateFormData] = useState(initialCandidateFormData);
  return (
    <div className="bg-white">
      <Tabs value={currentTab} onValueChange={handleTabChange}>
        <div className="w-full">
          <div className="flex items-baseline justify-between border-b pb-6 pt-24">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">
              Welcome to OnBoarding
            </h1>
            <TabsList>
              <TabsTrigger value="candidate">Candidate</TabsTrigger>
              <TabsTrigger value="recruiter">Recruiter</TabsTrigger>
            </TabsList>
          </div>
        </div>
        <TabsContent value="candidate" >
          <CommonForm formControls={candidateOnboardFormControls} buttonText={'Onboard as candidate'} formData={candidateFormData} setFormData={setCandidateFormData} />
        </TabsContent>
        <TabsContent value="recruiter" >
            <CommonForm formControls={RecruiterOnboardFormControls} buttonText={'Onboard as recruiter'} formData={recruiterFormData} setFormData={setRecruiterFormData}/>
        </TabsContent>
      </Tabs>
    </div>
  );
}
