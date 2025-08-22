// Election Management System
class ElectionManager {
    constructor() {
        this.electionsKey = "elections";
        this.currentElectionKey = "currentElection";
        this.votedUsersKey = "votedUsers";
    }

    // Get all elections
    getElections() {
        return JSON.parse(localStorage.getItem(this.electionsKey)) || [];
    }

    // Get active elections
    getActiveElections() {
        return this.getElections().filter(election => election.status === "active");
    }

    // Get election by ID
    getElectionById(electionId) {
        return this.getElections().find(election => election.id === electionId);
    }

    // Get current election
    getCurrentElection() {
        const electionId = localStorage.getItem(this.currentElectionKey);
        return electionId ? this.getElectionById(electionId) : null;
    }

    // Set current election
    setCurrentElection(electionId) {
        localStorage.setItem(this.currentElectionKey, electionId);
    }

    // Check if user has voted in election
    hasUserVotedInElection(username, electionId) {
        const votedUsers = JSON.parse(localStorage.getItem(this.votedUsersKey)) || {};
        return votedUsers[electionId] && votedUsers[electionId].includes(username);
    }

    // Mark user as voted in election
    markUserVoted(username, electionId) {
        const votedUsers = JSON.parse(localStorage.getItem(this.votedUsersKey)) || {};
        if (!votedUsers[electionId]) {
            votedUsers[electionId] = [];
        }
        votedUsers[electionId].push(username);
        localStorage.setItem(this.votedUsersKey, JSON.stringify(votedUsers));
    }

    // Get candidates for election
    getCandidatesForElection(electionId) {
        const election = this.getElectionById(electionId);
        return election ? election.candidates || [] : [];
    }

    // Add vote to candidate
    addVoteToCandidate(electionId, candidateId) {
        const elections = this.getElections();
        const electionIndex = elections.findIndex(e => e.id === electionId);
        
        if (electionIndex !== -1) {
            const candidateIndex = elections[electionIndex].candidates.findIndex(c => c.id === candidateId);
            if (candidateIndex !== -1) {
                elections[electionIndex].candidates[candidateIndex].votes = 
                    (elections[electionIndex].candidates[candidateIndex].votes || 0) + 1;
                localStorage.setItem(this.electionsKey, JSON.stringify(elections));
                return true;
            }
        }
        return false;
    }

    // Get election results
    getElectionResults(electionId) {
        const election = this.getElectionById(electionId);
        if (!election) return null;

        const candidates = [...election.candidates].sort((a, b) => (b.votes || 0) - (a.votes || 0));
        const totalVotes = candidates.reduce((sum, c) => sum + (c.votes || 0), 0);

        return {
            election: election,
            candidates: candidates,
            totalVotes: totalVotes
        };
    }
}

// Global election manager instance
const electionManager = new ElectionManager();
