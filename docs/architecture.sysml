package ResetCrewSystem {
    // SysML v2 textual model for the Reset Crew check-in pipeline.
    // Discord slash commands flow through n8n into a shared tracker,
    // then out to a React dashboard and back to Discord as streak posts.

    part def DiscordServer {
        port checkinOut : CheckinPort;
        port notifyIn : ~NotifyPort;
    }

    part def DiscordBot {
        port cmdIn : ~CheckinPort;
        port hookOut : WebhookPort;
    }

    part def N8nWorkflow {
        port hookIn : ~WebhookPort;
        port dataOut : DataPort;
        port notifyOut : NotifyPort;
    }

    part def Tracker {
        port dataIn : ~DataPort;
        port apiOut : ApiPort;
    }

    part def Dashboard {
        port apiIn : ~ApiPort;
    }

    port def CheckinPort { out item checkin : Checkin; }
    port def WebhookPort { out item payload : Checkin; }
    port def DataPort { out item row : Checkin; }
    port def ApiPort { out item streaks : Streak[*]; }
    port def NotifyPort { out item message : String; }

    item def Checkin {
        attribute user : String;
        attribute habit : String;
        attribute date : String;
    }

    item def Streak {
        attribute user : String;
        attribute days : Integer;
    }

    part system {
        part discord : DiscordServer;
        part bot : DiscordBot;
        part n8n : N8nWorkflow;
        part tracker : Tracker;      // Google Sheets now, NocoDB or Grist later
        part dashboard : Dashboard;  // React + TypeScript in CodeSandbox, StackBlitz, or Expo Snack

        connect discord.checkinOut to bot.cmdIn;
        connect bot.hookOut to n8n.hookIn;
        connect n8n.dataOut to tracker.dataIn;
        connect tracker.apiOut to dashboard.apiIn;
        connect n8n.notifyOut to discord.notifyIn;
    }
}
