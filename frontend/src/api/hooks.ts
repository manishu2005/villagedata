import { useQuery,useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";

//Dashboard
export const useRequestTrend=()=>{
  
  return useQuery({
    queryKey:["requests"],
   queryFn: async () => {
  const res = await api.get("/requests-trend");
 
  return res.data.data; // adjust here
}
  })
}

export const useEndpointUsage = () => {
  return useQuery({
    queryKey: ["endpoint-usage"],
    queryFn: async () => {
      const res = await api.get("/endpoint-usage");
      return res.data.data;
    },
    refetchInterval: 5000, //  live dashboard feel
  });
};
//users

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await api.get("/admin/users");
      return res.data.data;
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await api.get("/me"); // 👈 important
      return res.data.data;
    },
  });
};
//logs
export const useLogs=(filters:any)=>{
  return useQuery({
    queryKey:["logs",filters],
    queryFn: async()=>(await api.get("/admin/logs",{params:filters})).data.data,
  })
}

export const useUserDetail = (userId: string) => {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: async () => (await api.get(`/admin/users/${userId}`)).data.data,
    enabled: !!userId, // Only run if ID exists
  });
};

export const useUpdateUser = ()=>{
  const queryClient = useQueryClient();

 return useMutation({
    mutationFn: async ({ userId, updateData }: { userId: string; updateData: any }) => {
      return (await api.patch(`/admin/users/${userId}`, updateData)).data;
    },
    onSuccess: (data, variables) => {
     
      queryClient.invalidateQueries({ queryKey: ["user", variables.userId] });
    
      queryClient.invalidateQueries({ queryKey: ["users"] });
      
      console.log("Update successful!");
    },
  });
}

export const useMetrics = ()=>{
 return useQuery({
  queryKey:["metrics"],
  // queryFn: async()=>(await api.get("/admin/metrics")).data.data
  queryFn: async () => {
    const [statesRes, usersRes] = await Promise.all([
        api.get("/states"),
        api.get("/admin/users"),
      ]);

      return {
        totalVillages: statesRes.data?.data?.length || 0,
        activeUsers: usersRes.data?.data?.length || 0,
        requestsToday: 1200, // temp
        avgResponseTime: 120, // temp
        revenue: 5000, // temp
      };}
});

}
 
// States
export const useTotalStates = () => {
  return useQuery({
    queryKey: ["total-states"],
    queryFn: async () => {
      const res = await api.get("/states");
      return res.data.data || res.data;
    }
  });
};

// Districts
export const useTotalDistricts = () => {
  return useQuery({
    queryKey: ["total-districts"], // Unique key
    queryFn: async () => {
      const res = await api.get("/districts");
      return res.data.data || res.data;
    }
  });
};

// Sub-Districts
export const useTotalSubDistricts = () => {
  return useQuery({
    queryKey: ["total-sub-districts"], // Unique key
    queryFn: async () => {
      const res = await api.get("/subdistricts");
      return res.data.data || res.data;
    }
  });
};

// Villages
export const useTotalVillages = () => {
  return useQuery({
    queryKey: ["total-villages"], // Unique key
    queryFn: async () => {
      const res = await api.get("/villages"); // Pointing to correct endpoint
      return res.data.data || res.data;
    }
  });
};

// api/hooks.ts
export const useTotalcountVillage = () => {
  return useQuery({
    queryKey: ['villages-count'],
    queryFn: async () => {
      const { data } = await api.get('/villages?limit=1'); // We only need the 'total' field
      return data; // This should now be { success: true, total: 457059, ... }
    }
  });
};

export const usePlans = () => {
  return useQuery({
    queryKey: ["plans"],
    queryFn: async () => {
      console.log("Hook triggered!"); // Move this to the top
      try {
        const res = await api.get("/user-plans");
        console.log("API Response:", res.data);
        return res.data.data;
      } catch (err) {
        console.error("API Error:", err);
        throw err;
      }
    }
  });
};

export const useResponseTime = () => {
  return useQuery({
    queryKey: ["response-time"],
    queryFn: async () => {
      const res = await api.get("/response-time");
      return res.data.data;
    },
    refetchInterval: 5000, //  real-time feel
  });
};
export const useHeatmap = () => {
  return useQuery({
    queryKey: ["heatmap"],
    queryFn: async () => {
      const res = await api.get("/hourly-usage");
      return res.data.data;
    },
    refetchInterval: 10000, // live feel
  });
};

export const useUsageSummary = () =>
  useQuery({
    queryKey: ["usage-summary"],
    queryFn: async () =>
      (await api.get("/user/usage-summary")).data.data,
  });

  export const useUsageChart = (range: string) =>
  useQuery({
    queryKey: ["usage-chart", range],
    queryFn: async () =>
      (await api.get(`/user/usage-chart?range=${range}`)).data.data,
  });

  export const useTopStates = () => {
  return useQuery({
    queryKey: ["top-states"],
    queryFn: async () => {
      const res = await api.get("/top-states");
       return res.data.data;
    },
  });
};

export const useApproveUser = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log("🚀 Sending approve request for ID:", id);

      const res = await api.patch(`/admin/users/${id}/approve`);

      console.log("✅ API RESPONSE:", res.data);

      return res.data;
    },

    onSuccess: (data) => {
      console.log("🎉 SUCCESS:", data);

      qc.invalidateQueries({ queryKey: ["users"] });
    },

    onError: (error: any) => {
      console.error("❌ ERROR:", error.response?.data || error.message);
    },
  });
};

export const useSuspendUser = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id) => api.patch(`/admin/users/${id}/suspend`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
};

export const usePendingUsers = (filters: any) => {
  return useQuery({
    queryKey: ["users", filters.search, filters.status, filters.plan],

    queryFn: async () => {
      console.log("🔥 QUERY RUNNING WITH:", filters);

      const res = await api.get("/admin/users", {
        params: filters,
      });

      console.log("✅ API RESPONSE:", res.data);

      return res.data;
    },

    enabled: true, // 🔥 force run
  });
};

export const useUsage = () => {
  return useQuery({
    queryKey: ["usage"],
    queryFn: async () => (await api.get("/usage")).data.data,
  });
};

export const useUsageTrend = () => {
  return useQuery({
    queryKey: ["usage-trend"],
    queryFn: async () => (await api.get("/usage-trend")).data.data,
  });
};

export const useAccess = () => {
  return useQuery({
    queryKey: ["access"],
    queryFn: async () => (await api.get("/access")).data.data,
  });
};

export const useUpdateAccess = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (states: number[]) =>
      await api.put("/access", {stateIds: states }),

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["access"] });
    },
  });
};
